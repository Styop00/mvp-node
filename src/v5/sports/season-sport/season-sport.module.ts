import { Module } from '@nestjs/common';
import { SeasonSportService } from './season-sport.service';
import { SeasonSportController } from './season-sport.controller';
import { SeasonSport } from './season-sport.model';
import { SequelizeModule } from '@nestjs/sequelize';
import { UserSeasonSport } from '../../user-season-sports/user-season-sports.model';

@Module({
  providers: [SeasonSportService],
  controllers: [SeasonSportController],
  imports: [SequelizeModule.forFeature([SeasonSport, UserSeasonSport])],
  exports: [SeasonSportService],
})
export class SeasonSportModule {}
