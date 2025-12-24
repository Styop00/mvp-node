import { Module } from '@nestjs/common';
import { TournamentStructuresService } from './tournament-structures.service';
import { TournamentStructuresController } from './tournament-structures.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { TournamentStructure } from './tournament-structures.model';

@Module({
  providers: [TournamentStructuresService],
  controllers: [TournamentStructuresController],
  imports: [SequelizeModule.forFeature([TournamentStructure])],
})
export class TournamentStructuresModule {}
