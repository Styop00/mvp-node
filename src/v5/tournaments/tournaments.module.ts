import { Global, Module } from '@nestjs/common';
import { TournamentsService } from './tournaments.service';
import { TournamentsController } from './tournaments.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { Tournament } from './tournaments.model';
import { PoolsModule } from '../pools/pools.module';
import { Pool } from '../pools/pools.model';
import { Team } from '../teams/teams.model';
import { TeamsModule } from '../teams/teams.module';

@Global()
@Module({
  providers: [TournamentsService],
  controllers: [TournamentsController],
  imports: [
    PoolsModule,
    SequelizeModule.forFeature([Tournament, Pool, Team]),
    TeamsModule,
  ],
  exports: [TournamentsService],
})
export class TournamentsModule {}
