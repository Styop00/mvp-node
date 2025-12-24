import { Module } from '@nestjs/common';
import { CourtUsageService } from './court-usage.service';
import { CourtUsageController } from './court-usage.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { CourtUsage } from './court-usage.model';

@Module({
  providers: [CourtUsageService],
  controllers: [CourtUsageController],
  imports: [SequelizeModule.forFeature([CourtUsage])],
})
export class CourtUsageModule {}
