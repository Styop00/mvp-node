import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { SeasonSport } from '../sports/season-sport/season-sport.model';
import { System } from './system.model';
import { SystemService } from './system.service';

@Module({
  providers: [SystemService],
  imports: [SequelizeModule.forFeature([System, SeasonSport])],
  exports: [SystemService],
})
export class SystemModule {}
