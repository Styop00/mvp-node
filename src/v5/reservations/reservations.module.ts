import { Module } from '@nestjs/common';
import { ReservationsController } from './reservations.controller';
import { ReservationsService } from './reservations.service';
import { SequelizeModule } from '@nestjs/sequelize';
import { Reservation } from './reservations.model';
import { TimeSlotsModule } from '../time-slots/time-slots.module';

@Module({
  controllers: [ReservationsController],
  providers: [ReservationsService],
  imports: [SequelizeModule.forFeature([Reservation]), TimeSlotsModule],
  exports: [ReservationsService],
})
export class ReservationsModule {}
