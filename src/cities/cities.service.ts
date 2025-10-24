import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { CreateCityDto } from './dto/create-city.dto';
import { UpdateCityDto } from './dto/update-city.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { City } from './entities/city.entity';
import { Repository } from 'typeorm';
import { PaginationDto } from '../common/dtos/pagination.dto';

@Injectable()
export class CitiesService {
  private readonly logger = new Logger('CitiesService');

  private isUUID(term: string): boolean {
    const uuidRegex =
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    return uuidRegex.test(term);
  }

  constructor(
    @InjectRepository(City)
    private readonly cityRepository: Repository<City>,
  ) {}

  async create(createCityDto: CreateCityDto) {
    try {
      const city = this.cityRepository.create(createCityDto);
      await this.cityRepository.save(city);
      return city;
    } catch (error) {
      this.handleDBExceptions(error);
    }
  }

  async findAll(paginationDto: PaginationDto) {
    const { limit = 10, offset = 0 } = paginationDto;

    const cities = await this.cityRepository.find({
      take: limit,
      skip: offset,
      order: {
        name: 'ASC',
      },
    });

    return cities;
  }

  async findOne(term: string) {
    let city: City;

    if (this.isUUID(term)) {
      city = await this.cityRepository.findOneBy({ id: term });
    } else {
      const queryBuilder = this.cityRepository.createQueryBuilder('city');
      city = await queryBuilder
        .where('UPPER(name) = :name or slug = :slug', {
          name: term.toUpperCase(),
          slug: term.toLowerCase(),
        })
        .getOne();
    }

    if (!city)
      throw new NotFoundException(`Ciudad con "${term}" no encontrada`);

    return city;
  }

  async update(id: string, updateCityDto: UpdateCityDto) {
    const city = await this.cityRepository.preload({
      id: id,
      ...updateCityDto,
    });

    if (!city)
      throw new NotFoundException(`Ciudad con id: ${id} no encontrada`);

    try {
      await this.cityRepository.save(city);
      return city;
    } catch (error) {
      this.handleDBExceptions(error);
    }
  }

  async remove(id: string) {
    const city = await this.findOne(id);
    await this.cityRepository.remove(city);
  }

  private handleDBExceptions(error: any) {
    if (error.code === '23505') throw new BadRequestException(error.detail);

    this.logger.error(error);
    throw new InternalServerErrorException(
      'Error inesperado, revisa los logs del servidor',
    );
  }
}
