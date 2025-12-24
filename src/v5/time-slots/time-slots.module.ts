import { Module } from '@nestjs/common';
import { TimeSlotsService } from './time-slots.service';
import { TimeSlotsController } from './time-slots.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { TimeSlot } from './time-slots.model';
import { SeasonSportModule } from '../sports/season-sport/season-sport.module';
import { VenuesModule } from '../venues/venues.module';

@Module({
  providers: [TimeSlotsService],
  controllers: [TimeSlotsController],
  imports: [
    SequelizeModule.forFeature([TimeSlot]),
    SeasonSportModule,
    VenuesModule,
  ],
  exports: [TimeSlotsService],
})
export class TimeSlotsModule {}
