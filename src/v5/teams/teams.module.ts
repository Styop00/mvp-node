import { forwardRef, Module } from '@nestjs/common';
import { TeamsController } from './teams.controller';
import { TeamsService } from './teams.service';
import { SequelizeModule } from '@nestjs/sequelize';
import { Team } from './teams.model';
import { TeamSeasonSport } from './team-seasonSport.module';
import { TeamTournamentGroup } from './team-tournamentGroup.module';
import { TournamentGroup } from '../tournament-group/tournament-group.model';
import { TeamTournament } from './team-tournament.module';
import { UsersModule } from '../users/users.module';
import { PersonModule } from '../person/person.module';
import { MessagesModule } from '../messages/messages.module';
import { PlayerModule } from '../player/player.module';

@Module({
  controllers: [TeamsController],
  providers: [TeamsService],
  imports: [
    SequelizeModule.forFeature([Team, TeamSeasonSport, TournamentGroup]),
    TeamTournamentGroup,
    TeamTournament,
    UsersModule,
    forwardRef(() => PersonModule),
    MessagesModule,
    PlayerModule,
  ],
  exports: [TeamsService],
})
export class TeamsModule {}
