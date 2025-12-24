import { forwardRef, Module } from '@nestjs/common';
import { TournamentGroup } from './tournament-group.model';
import { TournamentGroupController } from './tournament-group.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { TournamentGroupService } from './tournament-group.service';
import { TeamsModule } from '../teams/teams.module';

@Module({
  providers: [TournamentGroupService],
  controllers: [TournamentGroupController],
  imports: [
    SequelizeModule.forFeature([TournamentGroup]),
    forwardRef(() => TeamsModule),
  ],
  exports: [TournamentGroupService],
})
export class TournamentGroupModule {}
