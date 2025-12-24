import { Injectable } from '@nestjs/common';
import { CommonService } from '../../../libs/common/common-service';
import { Conflict } from './conflicts.model';
import { InjectModel } from '@nestjs/sequelize';
import { FindOptions } from 'sequelize';

@Injectable()
export class ConflictsService extends CommonService<Conflict> {
  constructor(
    @InjectModel(Conflict) private conflictRepository: typeof Conflict,
  ) {
    super(Conflict);
  }

  async deleteByCondition(conditions?: FindOptions<Conflict>) {
    return await this.conflictRepository.destroy(conditions);
  }
}
