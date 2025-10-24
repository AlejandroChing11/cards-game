import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { CreateCardTypeDto } from './dto/create-card-type.dto';
import { UpdateCardTypeDto } from './dto/update-card-type.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { CardType } from './entities/card-type.entity';
import { Repository } from 'typeorm';
import { PaginationDto } from '../common/dtos/pagination.dto';

@Injectable()
export class CardTypesService {
  private readonly logger = new Logger('CardTypesService');

  private isUUID(term: string): boolean {
    const uuidRegex =
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    return uuidRegex.test(term);
  }

  constructor(
    @InjectRepository(CardType)
    private readonly cardTypeRepository: Repository<CardType>,
  ) {}

  async create(createCardTypeDto: CreateCardTypeDto) {
    try {
      const cardType = this.cardTypeRepository.create(createCardTypeDto);
      await this.cardTypeRepository.save(cardType);
      return cardType;
    } catch (error) {
      this.handleDBExceptions(error);
    }
  }

  async findAll(paginationDto: PaginationDto) {
    const { limit = 10, offset = 0 } = paginationDto;

    const cardTypes = await this.cardTypeRepository.find({
      take: limit,
      skip: offset,
      order: {
        name: 'ASC',
      },
    });

    return cardTypes;
  }

  async findOne(term: string) {
    let cardType: CardType;

    if (this.isUUID(term)) {
      cardType = await this.cardTypeRepository.findOneBy({ id: term });
    } else {
      const queryBuilder =
        this.cardTypeRepository.createQueryBuilder('cardType');
      cardType = await queryBuilder
        .where('UPPER(name) = :name or slug = :slug', {
          name: term.toUpperCase(),
          slug: term.toLowerCase(),
        })
        .getOne();
    }

    if (!cardType)
      throw new NotFoundException(`Tipo de carta con "${term}" no encontrado`);

    return cardType;
  }

  async update(id: string, updateCardTypeDto: UpdateCardTypeDto) {
    const cardType = await this.cardTypeRepository.preload({
      id: id,
      ...updateCardTypeDto,
    });

    if (!cardType)
      throw new NotFoundException(`Tipo de carta con id: ${id} no encontrado`);

    try {
      await this.cardTypeRepository.save(cardType);
      return cardType;
    } catch (error) {
      this.handleDBExceptions(error);
    }
  }

  async remove(id: string) {
    const cardType = await this.findOne(id);
    await this.cardTypeRepository.remove(cardType);
  }

  private handleDBExceptions(error: any) {
    if (error.code === '23505') throw new BadRequestException(error.detail);

    this.logger.error(error);
    throw new InternalServerErrorException(
      'Error inesperado, revisa los logs del servidor',
    );
  }
}
