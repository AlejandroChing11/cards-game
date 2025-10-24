import {
  BeforeInsert,
  BeforeUpdate,
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Card } from '../../cards/entities/card.entity';
import { ApiProperty } from '@nestjs/swagger';

@Entity({ name: 'card_types' })
export class CardType {
  @ApiProperty({
    format: 'uuid',
    description: 'Unique identifier',
    uniqueItems: true,
  })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({
    example: 'Fuego',
    description: 'Nombre del tipo de carta',
  })
  @Column('text', {
    unique: true,
  })
  name: string;

  @ApiProperty({
    example: 'Elemento de fuego con gran poder destructivo',
    description: 'Descripción del tipo',
    nullable: true,
  })
  @Column('text', {
    nullable: true,
  })
  description: string;

  @ApiProperty({
    example: 'fuego',
    description: 'Slug del tipo',
    uniqueItems: true,
  })
  @Column('text', {
    unique: true,
  })
  slug: string;

  @ApiProperty({
    example: '#FF5733',
    description: 'Color representativo del tipo',
    nullable: true,
  })
  @Column('text', {
    nullable: true,
  })
  color: string;

  @ApiProperty({
    type: () => Card,
    isArray: true,
    description: 'Cartas de este tipo',
  })
  @OneToMany(() => Card, (card) => card.cardType, {
    cascade: true,
    eager: true,
  })
  cards?: Card[];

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
