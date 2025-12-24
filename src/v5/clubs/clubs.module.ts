import { Module } from '@nestjs/common';
import { ClubsController } from './clubs.controller';
import { ClubsService } from './clubs.service';
import { Club } from './clubs.model';
import { SequelizeModule } from '@nestjs/sequelize';
import { TeamSeasonSport } from '../teams/team-seasonSport.module';
import { Registration } from './registration/registration.model';
import { RegistrationModule } from './registration/registration.module';
import { ClubSeasonSport } from './club_season-sport.model';
import { ClubVenues } from './club_venue.model';
import { CourtPriority } from '../courts/court-priority/court-priority.model';
import { CourtPriorityService } from '../courts/court-priority/court-priority.service';
import { UsersModule } from '../users/users.module';
import { MessagesModule } from '../messages/messages.module';

@Module({
  controllers: [ClubsController],
  providers: [ClubsService, CourtPriorityService],
  imports: [
    SequelizeModule.forFeature([
      Club,
      TeamSeasonSport,
      Registration,
      ClubSeasonSport,
      ClubVenues,
      CourtPriority,
    ]),
    RegistrationModule,
    UsersModule,
    MessagesModule,
  ],
  exports: [ClubsService],
})
export class ClubsModule {}
