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
import { CardsService } from './cards.service';
import { CreateCardDto } from './dto/create-card.dto';
import { UpdateCardDto } from './dto/update-card.dto';
import { ApiResponse, ApiTags } from '@nestjs/swagger';
import { Card } from './entities/card.entity';
import { PaginationDto } from '../common/dtos/pagination.dto';

@ApiTags('Cards')
@Controller('cards')
export class CardsController {
  constructor(private readonly cardsService: CardsService) {}

  @Post()
  @ApiResponse({
    status: 201,
    description: 'Carta creada exitosamente',
    type: Card,
  })
  @ApiResponse({ status: 400, description: 'Bad request' })
  create(@Body() createCardDto: CreateCardDto) {
    return this.cardsService.create(createCardDto);
  }

  @Get()
  @ApiResponse({
    status: 200,
    description: 'Lista de cartas',
    type: [Card],
  })
  findAll(@Query() paginationDto: PaginationDto) {
    return this.cardsService.findAll(paginationDto);
  }

  @Get('type/:cardTypeId')
  @ApiResponse({
    status: 200,
    description: 'Lista de cartas por tipo',
    type: [Card],
  })
  findByCardType(@Param('cardTypeId', ParseUUIDPipe) cardTypeId: string) {
    return this.cardsService.findByCardType(cardTypeId);
  }

  @Get('city/:cityId')
  @ApiResponse({
    status: 200,
    description: 'Lista de cartas por ciudad',
    type: [Card],
  })
  findByCity(@Param('cityId', ParseUUIDPipe) cityId: string) {
    return this.cardsService.findByCity(cityId);
  }

  @Get(':term')
  @ApiResponse({
    status: 200,
    description: 'Carta encontrada',
    type: Card,
  })
  @ApiResponse({ status: 404, description: 'Carta no encontrada' })
  findOne(@Param('term') term: string) {
    return this.cardsService.findOne(term);
  }

  @Patch(':id')
  @ApiResponse({
    status: 200,
    description: 'Carta actualizada',
    type: Card,
  })
  @ApiResponse({ status: 400, description: 'Bad request' })
  @ApiResponse({ status: 404, description: 'Carta no encontrada' })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateCardDto: UpdateCardDto,
  ) {
    return this.cardsService.update(id, updateCardDto);
  }

  @Delete(':id')
  @ApiResponse({ status: 200, description: 'Carta eliminada' })
  @ApiResponse({ status: 404, description: 'Carta no encontrada' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.cardsService.remove(id);
  }
}
