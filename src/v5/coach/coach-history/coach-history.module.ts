import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { CoachHistory } from './coach-history.model';
import { CoachHistoryController } from './coach-history.controller';
import { CoachHistoryService } from './coach-history.service';

@Module({
  providers: [CoachHistoryService],
  controllers: [CoachHistoryController],
  imports: [SequelizeModule.forFeature([CoachHistory])],
  exports: [CoachHistoryService],
})
export class CoachHistoryModule {}
