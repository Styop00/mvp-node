import { Injectable } from '@nestjs/common';
import { CommonService } from '../../../libs/common/common-service';
import { TimeSlot } from './time-slots.model';
import CreateTimeSlotDto from './dto/input/create-time_slot.input.dto';
import * as moment from 'moment/moment';
import { SeasonSportService } from '../sports/season-sport/season-sport.service';
import { Season } from '../seasons/seasons.model';

@Injectable()
export class TimeSlotsService extends CommonService<TimeSlot> {
  constructor(private seasonSportService: SeasonSportService) {
    super(TimeSlot);
  }

  async createTimeSlot(
    createTimeSlotDto: CreateTimeSlotDto,
  ): Promise<TimeSlot | TimeSlot[]> {
    const { createWeekly, useDifferent, ...data } = createTimeSlotDto;
    if (!createWeekly) {
      return await this.model.create(data);
    } else {
      let date = moment(data.date).format('YYYY-MM-DD');
      let expiration = moment(data.expiration).format('YYYY-MM-DD');

      const bulkData = [];
      const seasonSport = await this.seasonSportService.findOne({
        where: {
          id: data.seasonSportId,
        },
        include: [Season],
      });

      const seasonEnd = moment(
        seasonSport.season.name.split('/')[1] + '-05-31',
      );
      while (moment(date).isBefore(moment(seasonEnd))) {
        bulkData.push({
          ...data,
          date: date,
          expiration: expiration,
        });

        if (useDifferent) {
          expiration = moment(expiration).add(7, 'days').format('YYYY-MM-DD');
        }
        date = moment(date).add(7, 'days').format('YYYY-MM-DD');
      }

      return await this.model.bulkCreate(bulkData);
    }
  }
}
