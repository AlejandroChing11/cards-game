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

@Entity({ name: 'cities' })
export class City {
  @ApiProperty({
    format: 'uuid',
    description: 'Unique identifier',
    uniqueItems: true,
  })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({
    example: 'Atlantis',
    description: 'Nombre de la ciudad',
  })
  @Column('text', {
    unique: true,
  })
  name: string;

  @ApiProperty({
    example: 'Ciudad submarina legendaria',
    description: 'Descripción de la ciudad',
    nullable: true,
  })
  @Column('text', {
    nullable: true,
  })
  description: string;

  @ApiProperty({
    example: 'atlantis',
    description: 'Slug de la ciudad',
    uniqueItems: true,
  })
  @Column('text', {
    unique: true,
  })
  slug: string;

  @ApiProperty({
    type: () => Card,
    isArray: true,
    description: 'Cartas originarias de esta ciudad',
  })
  @OneToMany(() => Card, (card) => card.city, {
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
