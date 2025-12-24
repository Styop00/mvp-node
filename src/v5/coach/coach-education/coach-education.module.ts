import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { CoachEducation } from './coach-education.model';
import { CoachEducationService } from './coach-education.service';
import { CoachEducationController } from './coach-education.controller';
import { CoachModule } from '../coach.module';
import { UsersModule } from 'src/v5/users/users.module';
import { UserSeasonSportsModule } from 'src/v5/user-season-sports/user-season-sports.module';
import { PersonModule } from 'src/v5/person/person.module';
import { SeasonsModule } from 'src/v5/seasons/seasons.module';
import { CoachLicenseModule } from '../coach-license/coach-license.module';
import { CoachEducationLicenseType } from '../coach-education-license-type.model';
import { MailModule } from 'libs/mail/mail.module';

@Module({
  providers: [CoachEducationService],
  controllers: [CoachEducationController],
  imports: [
    SequelizeModule.forFeature([CoachEducation, CoachEducationLicenseType]),
    CoachModule,
    UsersModule,
    UserSeasonSportsModule,
    PersonModule,
    SeasonsModule,
    CoachLicenseModule,
    MailModule,
  ],
  exports: [CoachEducationService],
})
export class CoachEducationModule {}
