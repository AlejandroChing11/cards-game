import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { CreateCardDto } from './dto/create-card.dto';
import { UpdateCardDto } from './dto/update-card.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Card } from './entities/card.entity';
import { Repository } from 'typeorm';
import { PaginationDto } from '../common/dtos/pagination.dto';
import { CardType } from '../card-types/entities/card-type.entity';
import { City } from '../cities/entities/city.entity';

@Injectable()
export class CardsService {
  private readonly logger = new Logger('CardsService');

  private isUUID(term: string): boolean {
    const uuidRegex =
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    return uuidRegex.test(term);
  }

  constructor(
    @InjectRepository(Card)
    private readonly cardRepository: Repository<Card>,

    @InjectRepository(CardType)
    private readonly cardTypeRepository: Repository<CardType>,

    @InjectRepository(City)
    private readonly cityRepository: Repository<City>,
  ) {}

  async create(createCardDto: CreateCardDto) {
    try {
      const { cardTypeId, cityId, ...cardData } = createCardDto;

      const cardType = await this.cardTypeRepository.findOneBy({
        id: cardTypeId,
      });
      if (!cardType)
        throw new NotFoundException(
          `Tipo de carta con id ${cardTypeId} no encontrado`,
        );

      const city = await this.cityRepository.findOneBy({ id: cityId });
      if (!city)
        throw new NotFoundException(`Ciudad con id ${cityId} no encontrada`);

      const card = this.cardRepository.create({
        ...cardData,
        cardType,
        city,
      });

      await this.cardRepository.save(card);
      return card;
    } catch (error) {
      this.handleDBExceptions(error);
    }
  }

  async findAll(paginationDto: PaginationDto) {
    const { limit = 10, offset = 0 } = paginationDto;

    const cards = await this.cardRepository.find({
      take: limit,
      skip: offset,
      relations: {
        cardType: true,
        city: true,
      },
      order: {
        name: 'ASC',
      },
    });

    return cards;
  }

  async findOne(term: string) {
    let card: Card;

    if (this.isUUID(term)) {
      card = await this.cardRepository.findOne({
        where: { id: term },
        relations: {
          cardType: true,
          city: true,
        },
      });
    } else {
      const queryBuilder = this.cardRepository.createQueryBuilder('card');
      card = await queryBuilder
        .where('UPPER(name) = :name or slug = :slug', {
          name: term.toUpperCase(),
          slug: term.toLowerCase(),
        })
        .leftJoinAndSelect('card.cardType', 'cardType')
        .leftJoinAndSelect('card.city', 'city')
        .getOne();
    }

    if (!card) throw new NotFoundException(`Carta con "${term}" no encontrada`);

    return card;
  }

  async findByCardType(cardTypeId: string) {
    const cards = await this.cardRepository.find({
      where: {
        cardType: { id: cardTypeId },
      },
      relations: {
        cardType: true,
        city: true,
      },
    });

    return cards;
  }

  async findByCity(cityId: string) {
    const cards = await this.cardRepository.find({
      where: {
        city: { id: cityId },
      },
      relations: {
        cardType: true,
        city: true,
      },
    });

    return cards;
  }

  async update(id: string, updateCardDto: UpdateCardDto) {
    const { cardTypeId, cityId, ...cardData } = updateCardDto;

    const card = await this.cardRepository.preload({
      id: id,
      ...cardData,
    });

    if (!card) throw new NotFoundException(`Carta con id: ${id} no encontrada`);

    if (cardTypeId) {
      const cardType = await this.cardTypeRepository.findOneBy({
        id: cardTypeId,
      });
      if (!cardType)
        throw new NotFoundException(
          `Tipo de carta con id ${cardTypeId} no encontrado`,
        );
      card.cardType = cardType;
    }

    if (cityId) {
      const city = await this.cityRepository.findOneBy({ id: cityId });
      if (!city)
        throw new NotFoundException(`Ciudad con id ${cityId} no encontrada`);
      card.city = city;
    }

    try {
      await this.cardRepository.save(card);
      return this.findOne(card.id);
    } catch (error) {
      this.handleDBExceptions(error);
    }
  }

  async remove(id: string) {
    const card = await this.findOne(id);
    await this.cardRepository.remove(card);
  }

  private handleDBExceptions(error: any) {
    if (error.code === '23505') throw new BadRequestException(error.detail);

    this.logger.error(error);
    throw new InternalServerErrorException(
      'Error inesperado, revisa los logs del servidor',
    );
  }
}
