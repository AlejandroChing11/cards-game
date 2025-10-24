import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString, MinLength } from 'class-validator';

export class CreateCityDto {
  @ApiProperty({
    example: 'Atlantis',
    description: 'Nombre de la ciudad',
    minLength: 3,
  })
  @IsString()
  @MinLength(3)
  name: string;

  @ApiProperty({
    example: 'Ciudad sumergida con antiguo conocimiento mágico',
    description: 'Descripción de la ciudad',
    required: false,
  })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({
    example: 'atlantis',
    description: 'Slug de la ciudad (se genera automáticamente si no se proporciona)',
    required: false,
  })
  @IsString()
  @IsOptional()
  slug?: string;
}
