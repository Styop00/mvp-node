import { Module } from '@nestjs/common';
import { VenuesService } from './venues.service';
import { VenuesController } from './venues.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { Venue } from './venues.model';
import { ClubsModule } from '../clubs/clubs.module';
import { ClubsService } from '../clubs/clubs.service';
import { Club } from '../clubs/clubs.model';
import { VenueSeasonSport } from './venue_season-sport.module';
import { CourtsService } from '../courts/courts.service';
import { CourtsModule } from '../courts/courts.module';
import { Court } from '../courts/courts.model';
import { CourtUsage } from '../courts/court-usage/court-usage.model';
import { CourtUsageService } from '../courts/court-usage/court-usage.service';
import { CourtPriority } from '../courts/court-priority/court-priority.model';
import { CourtPriorityService } from '../courts/court-priority/court-priority.service';
import { UsersModule } from '../users/users.module';
import { MessagesModule } from '../messages/messages.module';

@Module({
  providers: [
    VenuesService,
    ClubsService,
    CourtsService,
    CourtUsageService,
    CourtPriorityService,
  ],
  controllers: [VenuesController],
  imports: [
    SequelizeModule.forFeature([
      Venue,
      Club,
      VenueSeasonSport,
      Court,
      CourtUsage,
      CourtPriority,
    ]),
    ClubsModule,
    CourtsModule,
    UsersModule,
    MessagesModule,
  ],
  exports: [VenuesService],
})
export class VenuesModule {}
