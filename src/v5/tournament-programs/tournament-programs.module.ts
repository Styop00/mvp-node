import { Module } from '@nestjs/common';
import { TournamentProgramsController } from './tournament-programs.controller';
import { TournamentProgramsService } from './tournament-programs.service';
import { SequelizeModule } from '@nestjs/sequelize';
import { TournamentProgram } from './tournament-programs.model';
import { RoundsModule } from "../rounds/rounds.module";

@Module({
  controllers: [TournamentProgramsController],
  providers: [TournamentProgramsService],
  imports: [SequelizeModule.forFeature([TournamentProgram]), RoundsModule],
})
export class TournamentProgramsModule {}
