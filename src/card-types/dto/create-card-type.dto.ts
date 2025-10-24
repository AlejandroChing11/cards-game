import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString, MinLength } from 'class-validator';

export class CreateCardTypeDto {
  @ApiProperty({
    example: 'Fuego',
    description: 'Nombre del tipo de carta',
    minLength: 3,
  })
  @IsString()
  @MinLength(3)
  name: string;

  @ApiProperty({
    example: 'Elemento de fuego con gran poder destructivo',
    description: 'Descripción del tipo',
    required: false,
  })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({
    example: '#FF5733',
    description: 'Color representativo del tipo en formato hexadecimal',
    required: false,
  })
  @IsString()
  @IsOptional()
  color?: string;

  @ApiProperty({
    example: 'fuego',
    description: 'Slug del tipo (se genera automáticamente si no se proporciona)',
    required: false,
  })
  @IsString()
  @IsOptional()
  slug?: string;
}
