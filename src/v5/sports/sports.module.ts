import { Module } from '@nestjs/common';
import { SportsService } from './sports.service';
import { SportsController } from './sports.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { Sport } from './sports.model';
import { SeasonSport } from './season-sport/season-sport.model';
import { SeasonSportModule } from './season-sport/season-sport.module';

@Module({
  providers: [SportsService],
  controllers: [SportsController],
  imports: [
    SequelizeModule.forFeature([Sport, SeasonSport]),
    SeasonSportModule,
  ],
})
export class SportsModule {}
