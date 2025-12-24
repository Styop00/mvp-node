import { Module } from '@nestjs/common';
import { TournamentProgramItemsService } from './tournament-program-items.service';
import { SequelizeModule } from '@nestjs/sequelize';
import { TournamentProgramItem } from './tournament-program-items.model';

@Module({
  providers: [TournamentProgramItemsService],
  imports: [SequelizeModule.forFeature([TournamentProgramItem])],
  exports: [TournamentProgramItemsService],
})
export class TournamentProgramItemsModule {}
