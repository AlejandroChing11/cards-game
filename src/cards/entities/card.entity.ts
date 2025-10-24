import {
  BeforeInsert,
  BeforeUpdate,
  Column,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { City } from '../../cities/entities/city.entity';
import { CardType } from '../../card-types/entities/card-type.entity';
import { ApiProperty } from '@nestjs/swagger';

@Entity({ name: 'cards' })
export class Card {
  @ApiProperty({
    format: 'uuid',
    description: 'Unique identifier',
    uniqueItems: true,
  })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({
    example: 'Dragón de Fuego',
    description: 'Nombre de la carta',
  })
  @Column('text', {
    unique: true,
  })
  name: string;

  @ApiProperty({
    example: 85,
    description: 'Nivel de poder de la carta (0-100)',
    minimum: 0,
    maximum: 100,
  })
  @Column('int', {
    default: 50,
  })
  powerLevel: number;

  @ApiProperty({
    example: 'https://ejemplo.com/imagenes/dragon-fuego.jpg',
    description: 'URL de la imagen de la carta',
  })
  @Column('text')
  imageUrl: string;

  @ApiProperty({
    example: 'dragon_de_fuego',
    description: 'Slug de la carta',
    uniqueItems: true,
  })
  @Column('text', {
    unique: true,
  })
  slug: string;

  @ApiProperty({
    type: () => CardType,
    description: 'Tipo de la carta (fuego, agua, tierra, aire)',
  })
  @ManyToOne(() => CardType, (cardType) => cardType.cards, {
    onDelete: 'CASCADE',
  })
  cardType: CardType;

  @ApiProperty({
    type: () => City,
    description: 'Ciudad de origen de la carta',
  })
  @ManyToOne(() => City, (city) => city.cards, {
    onDelete: 'CASCADE',
  })
  city: City;

  @BeforeInsert()
  checkSlugInsert() {
    if (!this.slug) {
      this.slug = this.name;
    }
    this.slug = this.slug
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replaceAll(' ', '_')
      .replaceAll("'", '');
  }

  @BeforeUpdate()
  checkSlugUpdate() {
    if (this.slug) {
      this.slug = this.slug
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replaceAll(' ', '_')
        .replaceAll("'", '');
    }
  }
}
