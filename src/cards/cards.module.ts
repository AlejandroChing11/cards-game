import { Module } from '@nestjs/common';
import { CardsService } from './cards.service';
import { CardsController } from './cards.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Card } from './entities/card.entity';
import { CardTypesModule } from '../card-types/card-types.module';
import { CitiesModule } from '../cities/cities.module';

@Module({
  controllers: [CardsController],
  providers: [CardsService],
  imports: [
    TypeOrmModule.forFeature([Card]),
    CardTypesModule,
    CitiesModule,
  ],
})
export class CardsModule {}
