import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseUUIDPipe,
  Query,
} from '@nestjs/common';
import { CitiesService } from './cities.service';
import { CreateCityDto } from './dto/create-city.dto';
import { UpdateCityDto } from './dto/update-city.dto';
import { ApiResponse, ApiTags } from '@nestjs/swagger';
import { City } from './entities/city.entity';
import { PaginationDto } from '../common/dtos/pagination.dto';

@ApiTags('Cities')
@Controller('cities')
export class CitiesController {
  constructor(private readonly citiesService: CitiesService) {}

  @Post()
  @ApiResponse({
    status: 201,
    description: 'Ciudad creada exitosamente',
    type: City,
  })
  @ApiResponse({ status: 400, description: 'Bad request' })
  create(@Body() createCityDto: CreateCityDto) {
    return this.citiesService.create(createCityDto);
  }

  @Get()
  @ApiResponse({
    status: 200,
    description: 'Lista de ciudades',
    type: [City],
  })
  findAll(@Query() paginationDto: PaginationDto) {
    return this.citiesService.findAll(paginationDto);
  }

  @Get(':term')
  @ApiResponse({
    status: 200,
    description: 'Ciudad encontrada',
    type: City,
  })
  @ApiResponse({ status: 404, description: 'Ciudad no encontrada' })
  findOne(@Param('term') term: string) {
    return this.citiesService.findOne(term);
  }

  @Patch(':id')
  @ApiResponse({
    status: 200,
    description: 'Ciudad actualizada',
    type: City,
  })
  @ApiResponse({ status: 400, description: 'Bad request' })
  @ApiResponse({ status: 404, description: 'Ciudad no encontrada' })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateCityDto: UpdateCityDto,
  ) {
    return this.citiesService.update(id, updateCityDto);
  }

  @Delete(':id')
  @ApiResponse({ status: 200, description: 'Ciudad eliminada' })
  @ApiResponse({ status: 404, description: 'Ciudad no encontrada' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.citiesService.remove(id);
  }
}
