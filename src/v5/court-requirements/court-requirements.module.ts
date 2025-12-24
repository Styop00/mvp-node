import { Module } from '@nestjs/common';
import { CourtRequirementsService } from './court-requirements.service';
import { CourtRequirementsController } from './court-requirements.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { CourtRequirements } from './court-requirements.model';

@Module({
  providers: [CourtRequirementsService],
  controllers: [CourtRequirementsController],
  imports: [SequelizeModule.forFeature([CourtRequirements])],
})
export class CourtRequirementsModule {}
