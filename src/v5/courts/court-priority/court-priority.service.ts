import { CreateCourtPriorityDto } from './dto/create-court-priority.dto';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { CommonService } from 'libs/common/common-service';
import { CourtPriority } from './court-priority.model';

@Injectable()
export class CourtPriorityService extends CommonService<CourtPriority> {
  constructor(
    @InjectModel(CourtPriority)
    private courtPriorityRepository: typeof CourtPriority,
  ) {
    super(CourtPriority);
  }

  async createAndUpdate(
    createCourtPriorityDtoArr: CreateCourtPriorityDto[],
    clubId: number,
  ) {
    await this.courtPriorityRepository.destroy({ where: { clubId } });

    return await this.courtPriorityRepository.bulkCreate(
      createCourtPriorityDtoArr.map((priority, index) => ({
        clubId: priority.clubId,
        courtId: priority.courtId,
        courtPriorityNumber: index + 1,
        teamId: priority.teamId || null,
      })),
    );
  }
}
