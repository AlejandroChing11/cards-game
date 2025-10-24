import { Module } from '@nestjs/common';
import { CardTypesService } from './card-types.service';
import { CardTypesController } from './card-types.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CardType } from './entities/card-type.entity';

@Module({
  controllers: [CardTypesController],
  providers: [CardTypesService],
  imports: [TypeOrmModule.forFeature([CardType])],
  exports: [TypeOrmModule],
})
export class CardTypesModule {}
