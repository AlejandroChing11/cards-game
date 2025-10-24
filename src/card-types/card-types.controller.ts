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
import { CardTypesService } from './card-types.service';
import { CreateCardTypeDto } from './dto/create-card-type.dto';
import { UpdateCardTypeDto } from './dto/update-card-type.dto';
import { ApiResponse, ApiTags } from '@nestjs/swagger';
import { CardType } from './entities/card-type.entity';
import { PaginationDto } from '../common/dtos/pagination.dto';

@ApiTags('Card Types')
@Controller('card-types')
export class CardTypesController {
  constructor(private readonly cardTypesService: CardTypesService) {}

  @Post()
  @ApiResponse({
    status: 201,
    description: 'Tipo de carta creado exitosamente',
    type: CardType,
  })
  @ApiResponse({ status: 400, description: 'Bad request' })
  create(@Body() createCardTypeDto: CreateCardTypeDto) {
    return this.cardTypesService.create(createCardTypeDto);
  }

  @Get()
  @ApiResponse({
    status: 200,
    description: 'Lista de tipos de cartas',
    type: [CardType],
  })
  findAll(@Query() paginationDto: PaginationDto) {
    return this.cardTypesService.findAll(paginationDto);
  }

  @Get(':term')
  @ApiResponse({
    status: 200,
    description: 'Tipo de carta encontrado',
    type: CardType,
  })
  @ApiResponse({ status: 404, description: 'Tipo de carta no encontrado' })
  findOne(@Param('term') term: string) {
    return this.cardTypesService.findOne(term);
  }

  @Patch(':id')
  @ApiResponse({
    status: 200,
    description: 'Tipo de carta actualizado',
    type: CardType,
  })
  @ApiResponse({ status: 400, description: 'Bad request' })
  @ApiResponse({ status: 404, description: 'Tipo de carta no encontrado' })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateCardTypeDto: UpdateCardTypeDto,
  ) {
    return this.cardTypesService.update(id, updateCardTypeDto);
  }

  @Delete(':id')
  @ApiResponse({ status: 200, description: 'Tipo de carta eliminado' })
  @ApiResponse({ status: 404, description: 'Tipo de carta no encontrado' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.cardTypesService.remove(id);
  }
}
