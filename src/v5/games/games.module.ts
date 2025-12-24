import { Module } from '@nestjs/common';
import { GamesService } from './games.service';
import { GamesController } from './games.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { Game } from './games.model';
import { PoolsModule } from '../pools/pools.module';
import { GameDraftModule } from '../game-draft/game-draft.module';
import { TournamentProgramItemsModule } from '../tournament-program-items/tournament-program-items.module';
import { CourtsModule } from '../courts/courts.module';
import { UserRoles } from '../roles/user-roles.module';
import { TimeSlotsModule } from '../time-slots/time-slots.module';
import { TournamentGroupModule } from '../tournament-group/tournament-group.module';
import { ClubsModule } from '../clubs/clubs.module';
import { ConflictsModule } from '../conflicts/conflicts.module';
import { TournamentConfigsModule } from '../tournament-configs/tournament-configs.module';
import { TeamsModule } from '../teams/teams.module';
import { ReservationsModule } from '../reservations/reservations.module';
import { BlockedPeriodsModule } from '../blocked-periods/blocked-periods.module';
import { SuggestionsModule } from '../suggestions/suggestions.module';
import { UtilsModule } from 'src/utils/utils-module';
import { MessagesModule } from '../messages/messages.module';

@Module({
  providers: [GamesService],
  controllers: [GamesController],
  imports: [
    SequelizeModule.forFeature([Game, UserRoles]),
    PoolsModule,
    GameDraftModule,
    TournamentProgramItemsModule,
    CourtsModule,
    TimeSlotsModule,
    TournamentGroupModule,
    ClubsModule,
    ConflictsModule,
    TournamentConfigsModule,
    TeamsModule,
    ReservationsModule,
    BlockedPeriodsModule,
    SuggestionsModule,
    UtilsModule,
    MessagesModule,
  ],
  exports: [GamesService],
})
export class GamesModule {}
