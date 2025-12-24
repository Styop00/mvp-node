import { Module } from '@nestjs/common';
import { BlockedPeriodsController } from './blocked-periods.controller';
import { BlockedPeriodsService } from './blocked-periods.service';
import { SequelizeModule } from '@nestjs/sequelize';
import { BlockedPeriod } from './blocked-periods.model';
import { BlockedPeriodTournamentGroup } from './blocked-periods-tournament-groups.module';

@Module({
  controllers: [BlockedPeriodsController],
  providers: [BlockedPeriodsService],
  imports: [
    SequelizeModule.forFeature([BlockedPeriod, BlockedPeriodTournamentGroup]),
  ],
  exports: [BlockedPeriodsService],
})
export class BlockedPeriodsModule {}
