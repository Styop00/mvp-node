import { Module } from '@nestjs/common';
import { CalendarService } from './calendar.service';
import { CalendarController } from './calendar.controller';
import { CourtsModule } from '../courts/courts.module';
import { GamesModule } from '../games/games.module';
import { TimeSlotsModule } from '../time-slots/time-slots.module';
import { ReservationsModule } from '../reservations/reservations.module';
import { SuggestionsModule } from '../suggestions/suggestions.module';
import { TeamsModule } from '../teams/teams.module';
import { UsersModule } from '../users/users.module';

@Module({
  providers: [CalendarService],
  controllers: [CalendarController],
  imports: [
    CourtsModule,
    GamesModule,
    TimeSlotsModule,
    ReservationsModule,
    SuggestionsModule,
    TeamsModule,
    UsersModule,
  ],
})
export class CalendarModule {}
