import { ApiProperty } from '@nestjs/swagger';
import {
  IsInt,
  IsOptional,
  IsString,
  IsUrl,
  IsUUID,
  Max,
  Min,
  MinLength,
} from 'class-validator';

export class CreateCardDto {
  @ApiProperty({
    example: 'Dragón de Fuego',
    description: 'Nombre de la carta',
    minLength: 3,
  })
  @IsString()
  @MinLength(3)
  name: string;

  @ApiProperty({
    example: 85,
    description: 'Nivel de poder de la carta',
    minimum: 0,
    maximum: 100,
  })
  @IsInt()
  @Min(0)
  @Max(100)
  powerLevel: number;

  @ApiProperty({
    example: 'https://ejemplo.com/imagenes/dragon-fuego.jpg',
    description: 'URL de la imagen de la carta',
  })
  @IsUrl()
  imageUrl: string;

  @ApiProperty({
    format: 'uuid',
    example: '550e8400-e29b-41d4-a716-446655440000',
    description: 'ID del tipo de carta',
  })
  @IsUUID()
  cardTypeId: string;

  @ApiProperty({
    format: 'uuid',
    example: '650e8400-e29b-41d4-a716-446655440001',
    description: 'ID de la ciudad de origen',
  })
  @IsUUID()
  cityId: string;

  @ApiProperty({
    example: 'dragon_de_fuego',
    description: 'Slug de la carta (se genera automáticamente si no se proporciona)',
    required: false,
  })
  @IsString()
  @IsOptional()
  slug?: string;
}
