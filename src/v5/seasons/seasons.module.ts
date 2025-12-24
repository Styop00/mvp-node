import { Module } from '@nestjs/common';
import { SeasonsController } from './seasons.controller';
import { SeasonsService } from './seasons.service';
import { SequelizeModule } from '@nestjs/sequelize';
import { Season } from './seasons.model';
import { SeasonSport } from '../sports/season-sport/season-sport.model';

@Module({
  controllers: [SeasonsController],
  providers: [SeasonsService],
  imports: [SequelizeModule.forFeature([Season, SeasonSport])],
  exports: [SeasonsService],
})
export class SeasonsModule {}
