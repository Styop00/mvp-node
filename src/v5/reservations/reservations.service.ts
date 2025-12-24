import { Injectable } from '@nestjs/common';
import { CommonService } from '../../../libs/common/common-service';
import { Reservation } from './reservations.model';
import { Op, WhereOptions } from 'sequelize';
import { MakeNullishOptional } from 'sequelize/types/utils';
import { CreateReservationDto } from './dto/input/create-reservation.dto';
import * as moment from 'moment/moment';
import { TimeSlot } from '../time-slots/time-slots.model';
import { TimeSlotsService } from '../time-slots/time-slots.service';
import { Exception } from 'handlebars';
import { UpdateReservationDto } from './dto/input/update-reservation.dto';

@Injectable()
export class ReservationsService extends CommonService<Reservation> {
  constructor(private readonly timeSlotsService: TimeSlotsService) {
    super(Reservation);
  }

  async updateByCondition(
    conditions: WhereOptions,
    item: Partial<Reservation['_attributes']>,
  ) {
    return await this.model.update(item, { where: conditions });
  }

  async bulkCreate(
    data: Array<MakeNullishOptional<Reservation['_creationAttributes']>>,
  ) {
    return await this.model.bulkCreate(data);
  }

  async createReservation(createReservationDto: CreateReservationDto) {
    const time = await this.timeSlotsService.findOne({
      where: {
        id: createReservationDto.timeSlotId,
      },
    });
    const timeStart = moment(createReservationDto.startTime, 'HH:mm').format(
      'HH:mm',
    );
    const timeEnd = moment(createReservationDto.endTime, 'HH:mm').format(
      'HH:mm',
    );

    const check = await this.checkReservation(
      timeStart,
      timeEnd,
      time.courtId,
      time.date.toString(),
    );

    if (check) {
      return check;
    }

    return await this.create({
      gameId: createReservationDto.gameId,
      timeSlotId: time.id,
      startTime: createReservationDto.startTime,
      endTime: createReservationDto.endTime,
      clubId: createReservationDto.clubId,
      typeId: createReservationDto.typeId,
      text: createReservationDto.text,
      ageGroup: createReservationDto.ageGroup,
    });
  }

  async checkReservation(
    timeStart: string,
    timeEnd: string,
    courtId: number,
    date: string,
    timeSlotId?: number,
    reservationId?: number,
  ) {
    const reservation = await this.model.findOne({
      where: {
        isDeleted: false,
        [Op.or]: [
          {
            startTime: {
              [Op.gte]: timeStart,
              [Op.lte]: timeEnd,
            },
          },
          {
            endTime: {
              [Op.gte]: timeStart,
              [Op.lte]: timeEnd,
            },
          },
          {
            endTime: {
              [Op.gt]: timeStart,
            },
            startTime: {
              [Op.lt]: timeStart,
            },
          },
        ],
        ...(timeSlotId
          ? {
              timeSlotId: { [Op.not]: timeSlotId },
            }
          : {}),
        ...(reservationId
          ? {
              id: { [Op.not]: reservationId },
            }
          : {}),
      },
      include: [
        {
          model: TimeSlot,
          where: {
            courtId: courtId,
            date: date,
          },
          required: true,
        },
      ],
    });

    if (reservation) {
      return new Exception(
        `The court is reserved for other purposes ${moment(reservation.startTime, 'HH:mm').format('HH:mm')} to ${moment(reservation.endTime, 'HH:mm').format('HH:mm')} ${reservation.text ? reservation.text : reservation.type ? reservation.type.text : ''}`,
      );
    }
    return false;
  }

  async updateReservation(
    id: number,
    updateReservationDto: UpdateReservationDto,
  ) {
    const time = await this.timeSlotsService.findOne({
      where: {
        id: updateReservationDto.timeSlotId,
      },
    });

    const timeStart = moment(updateReservationDto.startTime, 'HH:mm').format(
      'HH:mm',
    );
    const timeEnd = moment(updateReservationDto.endTime, 'HH:mm').format(
      'HH:mm',
    );

    const check = await this.checkReservation(
      timeStart,
      timeEnd,
      time.courtId,
      time.date.toString(),
      null,
      id,
    );

    if (check) {
      return check;
    }

    return await this.update(id, {
      gameId: updateReservationDto.gameId,
      timeSlotId: updateReservationDto.timeSlotId,
      startTime: updateReservationDto.startTime,
      endTime: updateReservationDto.endTime,
      clubId: updateReservationDto.clubId,
      typeId: updateReservationDto.typeId,
      text: updateReservationDto.text,
      ageGroup: updateReservationDto.ageGroup,
    });
  }
}
