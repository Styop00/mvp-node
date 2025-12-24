import { Module } from '@nestjs/common';
import { CourtsService } from './courts.service';
import { CourtsController } from './courts.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { Court } from './courts.model';
import { CourtRequirementsModule } from '../court-requirements/court-requirements.module';
import { CourtUsageModule } from './court-usage/court-usage.module';
import { CourtUsageService } from './court-usage/court-usage.service';
import { CourtUsage } from './court-usage/court-usage.model';
import { CourtPriority } from './court-priority/court-priority.model';
import { CourtPriorityModule } from './court-priority/court-priority.module';
import { CourtPriorityService } from './court-priority/court-priority.service';

@Module({
  providers: [CourtsService, CourtUsageService, CourtPriorityService],
  controllers: [CourtsController],
  imports: [
    SequelizeModule.forFeature([Court, CourtUsage, CourtPriority]),
    CourtRequirementsModule,
    CourtUsageModule,
    CourtPriorityModule,
  ],
  exports: [CourtsService],
})
export class CourtsModule {}
