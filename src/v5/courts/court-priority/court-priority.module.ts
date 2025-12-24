import { Module } from '@nestjs/common';
import { CourtPriorityService } from './court-priority.service';
import { CourtPriorityController } from './court-priority.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { CourtPriority } from './court-priority.model';

@Module({
  providers: [CourtPriorityService],
  controllers: [CourtPriorityController],
  imports: [SequelizeModule.forFeature([CourtPriority])],
})
export class CourtPriorityModule {}
