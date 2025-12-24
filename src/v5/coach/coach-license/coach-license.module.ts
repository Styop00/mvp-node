import { Module } from '@nestjs/common';
import { CoachLicense } from './coach-license.model';
import { CoachLicenseService } from './coach-license.service';
import { SequelizeModule } from '@nestjs/sequelize';
import { CoachLicenseController } from './coach-license.controller';

@Module({
  providers: [CoachLicenseService],
  controllers: [CoachLicenseController],
  imports: [SequelizeModule.forFeature([CoachLicense])],
  exports: [CoachLicenseService],
})
export class CoachLicenseModule {}
