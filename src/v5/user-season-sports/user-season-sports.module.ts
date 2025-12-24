import { Module } from '@nestjs/common';
import { UserSeasonSportsController } from './user-season-sports.controller';
import { UserSeasonSportsService } from './user-season-sports.service';
import { SequelizeModule } from '@nestjs/sequelize';
import { UserSeasonSport } from './user-season-sports.model';

@Module({
  controllers: [UserSeasonSportsController],
  providers: [UserSeasonSportsService],
  imports: [SequelizeModule.forFeature([UserSeasonSport])],
  exports: [UserSeasonSportsService],
})
export class UserSeasonSportsModule {}
