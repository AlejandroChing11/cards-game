# Cards Game API

API REST para gestionar un sistema de cartas de juego estilo Magic/Yu-Gi-Oh, desarrollada con NestJS, TypeORM y PostgreSQL.

## 📋 Descripción

Sistema backend para la compañía Cards & Cards que permite gestionar cartas de juego con sus tipos elementales y ciudades de origen. Incluye un sistema de relaciones entre entidades que permite organizar y filtrar las cartas por diferentes criterios.

## 🏗️ Arquitectura

### Entidades

1. **Card (Carta)**
   - `id`: UUID único
   - `name`: Nombre de la carta
   - `powerLevel`: Nivel de poder (0-100)
   - `imageUrl`: URL de la imagen
   - `slug`: Identificador amigable
   - `cardType`: Relación Many-to-One con CardType
   - `city`: Relación Many-to-One con City

2. **CardType (Tipo de Carta)**
   - `id`: UUID único
   - `name`: Nombre del tipo (Fuego, Agua, Tierra, Aire, etc.)
   - `description`: Descripción del tipo
   - `slug`: Identificador amigable
   - `color`: Color representativo en formato hexadecimal
   - `cards`: Relación One-to-Many con Card

3. **City (Ciudad de Origen)**
   - `id`: UUID único
   - `name`: Nombre de la ciudad
   - `description`: Descripción de la ciudad
   - `slug`: Identificador amigable
   - `cards`: Relación One-to-Many con Card

### Módulos

- **CardsModule**: Gestión de cartas
- **CardTypesModule**: Gestión de tipos de cartas
- **CitiesModule**: Gestión de ciudades
- **CommonModule**: DTOs y utilidades comunes

## 🚀 Instalación y Configuración

### Prerrequisitos

- Node.js (v16 o superior)
- Docker y Docker Compose
- npm o yarn

### Pasos de Instalación

1. **Clonar el repositorio** (si aplica)

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar variables de entorno**

Crear archivo `.env` en la raíz:
```env
DB_PASSWORD=CardsGame2026
DB_NAME=CardsGameDB
DB_HOST=localhost
DB_PORT=5435
DB_USERNAME=postgres
PORT=3003
```

4. **Iniciar la base de datos**
```bash
docker-compose up -d
```

5. **Iniciar la aplicación**
```bash
# Desarrollo
npm run start:dev

# Producción
npm run build
npm run start:prod
```

## 📚 Endpoints API

### Card Types (Tipos de Cartas)

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | `/api/card-types` | Crear un nuevo tipo de carta |
| GET | `/api/card-types` | Obtener todos los tipos (paginado) |
| GET | `/api/card-types/:term` | Obtener un tipo por ID, nombre o slug |
| PATCH | `/api/card-types/:id` | Actualizar un tipo de carta |
| DELETE | `/api/card-types/:id` | Eliminar un tipo de carta |

**Ejemplo POST** `/api/card-types`:
```json
{
  "name": "Fuego",
  "description": "Elemento de fuego con gran poder destructivo",
  "color": "#FF5733"
}
```

### Cities (Ciudades)

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | `/api/cities` | Crear una nueva ciudad |
| GET | `/api/cities` | Obtener todas las ciudades (paginado) |
| GET | `/api/cities/:term` | Obtener una ciudad por ID, nombre o slug |
| PATCH | `/api/cities/:id` | Actualizar una ciudad |
| DELETE | `/api/cities/:id` | Eliminar una ciudad |

**Ejemplo POST** `/api/cities`:
```json
{
  "name": "Atlantis",
  "description": "Ciudad sumergida con antiguo conocimiento mágico"
}
```

### Cards (Cartas)

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | `/api/cards` | Crear una nueva carta |
| GET | `/api/cards` | Obtener todas las cartas (paginado) |
| GET | `/api/cards/:term` | Obtener una carta por ID, nombre o slug |
| GET | `/api/cards/type/:cardTypeId` | Obtener cartas por tipo |
| GET | `/api/cards/city/:cityId` | Obtener cartas por ciudad |
| PATCH | `/api/cards/:id` | Actualizar una carta |
| DELETE | `/api/cards/:id` | Eliminar una carta |

**Ejemplo POST** `/api/cards`:
```json
{
  "name": "Dragón de Fuego",
  "powerLevel": 85,
  "imageUrl": "https://ejemplo.com/imagenes/dragon-fuego.jpg",
  "cardTypeId": "uuid-del-tipo-fuego",
  "cityId": "uuid-de-la-ciudad"
}
```

## 🔍 Paginación

Todos los endpoints GET que retornan listas soportan paginación:

```
GET /api/cards?limit=10&offset=0
GET /api/card-types?limit=5&offset=10
GET /api/cities?limit=20&offset=0
```

**Parámetros:**
- `limit`: Cantidad de elementos por página (default: 10)
- `offset`: Número de elementos a saltar (default: 0)

## 📖 Documentación Swagger

Una vez iniciada la aplicación, accede a la documentación interactiva en:

```
http://localhost:3003/api/docs
```

Aquí podrás:
- Ver todos los endpoints disponibles
- Probar las peticiones directamente
- Ver los esquemas de datos
- Consultar ejemplos de request/response

## 🗄️ Base de Datos

### Conexión

- **Host**: localhost
- **Puerto**: 5435
- **Base de datos**: CardsGameDB
- **Usuario**: postgres
- **Contraseña**: CardsGame2026

### Gestión con Docker

```bash
# Iniciar contenedor
docker-compose up -d

# Detener contenedor
docker-compose down

# Ver logs
docker-compose logs -f

# Reiniciar contenedor
docker-compose restart
```

## 🧪 Flujo de Pruebas Recomendado

### 1. Crear Tipos de Cartas

```bash
# Tipo Fuego
POST http://localhost:3003/api/card-types
{
  "name": "Fuego",
  "description": "Elemento de fuego con gran poder destructivo",
  "color": "#FF5733"
}

# Tipo Agua
POST http://localhost:3003/api/card-types
{
  "name": "Agua",
  "description": "Elemento de agua con habilidades curativas",
  "color": "#3498DB"
}
```

### 2. Crear Ciudades

```bash
# Ciudad Atlantis
POST http://localhost:3003/api/cities
{
  "name": "Atlantis",
  "description": "Ciudad sumergida con antiguo conocimiento mágico"
}

# Ciudad Phoenix
POST http://localhost:3003/api/cities
{
  "name": "Phoenix",
  "description": "Ciudad del eterno renacer de las cenizas"
}
```

### 3. Crear Cartas

```bash
POST http://localhost:3003/api/cards
{
  "name": "Dragón de Fuego",
  "powerLevel": 85,
  "imageUrl": "https://ejemplo.com/dragon-fuego.jpg",
  "cardTypeId": "[UUID del tipo Fuego]",
  "cityId": "[UUID de Phoenix]"
}
```

### 4. Consultar Cartas

```bash
# Todas las cartas
GET http://localhost:3003/api/cards

# Cartas de tipo Fuego
GET http://localhost:3003/api/cards/type/[UUID del tipo Fuego]

# Cartas de Atlantis
GET http://localhost:3003/api/cards/city/[UUID de Atlantis]
```

## 🛠️ Tecnologías Utilizadas

- **NestJS 10**: Framework Node.js para aplicaciones escalables
- **TypeORM 0.3.20**: ORM para gestión de base de datos
- **PostgreSQL 14.3**: Base de datos relacional
- **Swagger/OpenAPI**: Documentación de API
- **class-validator**: Validación de DTOs
- **class-transformer**: Transformación de objetos
- **Docker**: Contenedorización de la base de datos

## 📝 Características Principales

### ✅ Validación de Datos
- Validación automática de DTOs con class-validator
- Sanitización de entrada con whitelist y forbidNonWhitelisted
- Validación de UUIDs en parámetros de ruta

### ✅ Generación Automática de Slugs
- Todas las entidades generan slugs automáticamente
- Normalización de caracteres especiales
- Conversión a minúsculas

### ✅ Manejo de Errores
- Excepciones personalizadas para diferentes escenarios
- Logger integrado para seguimiento de errores
- Mensajes descriptivos en español

### ✅ Relaciones entre Entidades
- Cascade operations para mantener integridad
- Eager loading configurable
- Validación de existencia de entidades relacionadas

### ✅ Búsqueda Flexible
- Búsqueda por UUID, nombre o slug
- Filtrado por tipo de carta
- Filtrado por ciudad de origen

## 📂 Estructura del Proyecto

```
cards-game-api/
├── src/
│   ├── cards/              # Módulo de cartas
│   │   ├── dto/
│   │   ├── entities/
│   │   ├── cards.controller.ts
│   │   ├── cards.service.ts
│   │   └── cards.module.ts
│   ├── card-types/         # Módulo de tipos
│   │   ├── dto/
│   │   ├── entities/
│   │   ├── card-types.controller.ts
│   │   ├── card-types.service.ts
│   │   └── card-types.module.ts
│   ├── cities/             # Módulo de ciudades
│   │   ├── dto/
│   │   ├── entities/
│   │   ├── cities.controller.ts
│   │   ├── cities.service.ts
│   │   └── cities.module.ts
│   ├── common/             # Módulo común
│   │   ├── dtos/
│   │   └── common.module.ts
│   ├── app.module.ts
│   └── main.ts
├── docker-compose.yaml
├── .env
├── .env.template
├── package.json
└── tsconfig.json
```

## 🔐 Seguridad

- Variables de entorno para credenciales sensibles
- Validación estricta de entrada de datos
- Sanitización automática de datos
- Cascada de eliminación para mantener integridad referencial

## 📊 Estado del Proyecto

✅ **Completado** - Proyecto 3 de 3 completado y funcional

- ✅ Base de datos PostgreSQL configurada
- ✅ Entidades y relaciones implementadas
- ✅ CRUD completo para todas las entidades
- ✅ Validación de datos
- ✅ Documentación Swagger
- ✅ Paginación implementada
- ✅ Búsquedas y filtros funcionales

## 🆘 Solución de Problemas

### La aplicación no inicia
- Verificar que Docker esté corriendo
- Verificar que el puerto 3003 esté disponible
- Revisar las variables de entorno en `.env`

### Error de conexión a base de datos
- Verificar que el contenedor de Docker esté corriendo: `docker ps`
- Verificar credenciales en `.env`
- Revisar logs: `docker-compose logs`

### Error 404 en endpoints
- Verificar que la URL incluya el prefijo `/api`
- Ejemplo correcto: `http://localhost:3003/api/cards`

## 👥 Autor

Proyecto desarrollado como parte de la materia de Desarrollo Web Full Stack.

---

**Última actualización**: 2025
