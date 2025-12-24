import { Injectable } from '@nestjs/common';
import { CommonService } from '../../../libs/common/common-service';
import { Round } from './rounds.model';
import { CreateRoundDto } from './dto/input/create-round.dto';
import { TournamentsService } from '../tournaments/tournaments.service';
import * as moment from 'moment';
import RecreateRoundDto from './dto/input/recreate-round.dto';
import { FindOptions, Op } from 'sequelize';
import { UpdateRoundDto } from './dto/input/update-round.dto';

@Injectable()
export class RoundsService extends CommonService<Round> {
  constructor(protected readonly tournamentService: TournamentsService) {
    super(Round);
  }

  async createMany(createRoundDto: CreateRoundDto) {
    const tournamentId = createRoundDto.tournamentId;
    let startDate = moment(createRoundDto.startDate).add(
      7 - moment(createRoundDto.startDate).weekday(),
      'days',
    );
    const endDate = moment(createRoundDto.endDate);

    let index = 0;
    const insertData = [];

    while (index < 52 && moment(startDate).add(6, 'days').isBefore(endDate)) {
      insertData.push({
        number: index + 1,
        tournamentId: tournamentId,
        fromDate: moment(startDate),
        toDate: moment(startDate).add(6, 'days'),
        week: moment(startDate).week(),
        year: moment(startDate).add(6, 'days').year(),
      });

      startDate = startDate.add(7, 'days');
      index++;
    }

    return await this.model.bulkCreate(insertData);
  }

  async recreate(data: Array<RecreateRoundDto>) {
    const existingIds = data
      .filter((round) => !!round.id)
      .map((round) => round.id);

    await this.model.destroy({ where: { id: { [Op.in]: existingIds } } });

    return await this.model.bulkCreate(
      data.map((round) => {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { id, ...roundData } = round;
        return roundData;
      }),
    );
  }

  async destroyByCondition(conditions: FindOptions<Round>) {
    return await this.model.destroy(conditions);
  }

  async updateMany(data: Array<UpdateRoundDto>) {
    const roundIds = data.map((round) => round.id);
    const tournamentId = data[0].tournamentId;

    await this.model.update(
      { tournamentId: tournamentId },
      { where: { id: { [Op.in]: roundIds } } },
    );

    const deletedRounds = data
      .filter((round) => !!round.deleted)
      .map((round) => round.id);

    await this.model.update(
      { number: 0, deleted: true },
      { where: { id: { [Op.in]: deletedRounds } } },
    );

    const activeRounds = data.filter((round) => !round.deleted);

    for (const round of activeRounds) {
      await this.model.update(
        { number: round.number },
        { where: { id: round.id } },
      );
    }

    return true;
  }
}
