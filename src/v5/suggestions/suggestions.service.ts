import { Injectable } from '@nestjs/common';
import { CommonService } from '../../../libs/common/common-service';
import { Suggestion } from './suggestions.model';
import { WhereOptions } from 'sequelize';

@Injectable()
export class SuggestionsService extends CommonService<Suggestion> {
  constructor() {
    super(Suggestion);
  }

  async updateByCondition(
    conditions: WhereOptions,
    data: Partial<Suggestion['_attributes']>,
  ): Promise<boolean> {
    try {
      const [numberOfAffectedRows] = await this.model.update(data, {
        where: { ...conditions } as WhereOptions,
      });
      return numberOfAffectedRows > 0;
    } catch (e) {
      throw new Error(e);
    }
  }
}
