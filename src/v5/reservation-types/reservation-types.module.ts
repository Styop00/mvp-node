import { Module } from '@nestjs/common';
import { ReservationTypesService } from './reservation-types.service';
import { ReservationTypesController } from './reservation-types.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { ReservationType } from './reservation-types.model';

@Module({
  providers: [ReservationTypesService],
  controllers: [ReservationTypesController],
  imports: [SequelizeModule.forFeature([ReservationType])],
  exports: [ReservationTypesService],
})
export class ReservationTypesModule {}
