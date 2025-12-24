import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Court } from './courts.model';
import { CommonService } from '../../../libs/common/common-service';
import { CreateCourtDto } from './dto/input/create-court.dto';
import { CourtUsageService } from './court-usage/court-usage.service';
import { UpdateCourtDto } from './dto/input/update-court.dto';
import { CourtUsage } from './court-usage/court-usage.model';

@Injectable()
export class CourtsService extends CommonService<Court> {
  constructor(
    @InjectModel(Court) private courtRepository: typeof Court,
    private courtUsageService: CourtUsageService,
  ) {
    super(Court);
  }

  async getCourts(
    limit: number,
    offset: number,
  ): Promise<{ rows: Court[]; count: number }> {
    return await this.courtRepository.findAndCountAll({
      order: ['id'],
      limit: limit,
      offset: offset,
      include: [CourtUsage],
    });
  }
  async createCourt(
    createCourtDto: CreateCourtDto,
    courtRequirements: {
      courtRequirement1?: number;
      courtRequirement2?: number;
      courtRequirement3?: number;
      courtRequirement4?: number;
    },
  ) {
    const response = await this.courtRepository.create(createCourtDto);

    const {
      courtRequirement1 = 0,
      courtRequirement2 = 0,
      courtRequirement3 = 0,
      courtRequirement4 = 0,
    } = courtRequirements || {};
    const courtId = response.id;

    await this.insertOrUpdateCourtUsage(courtId, Number(courtRequirement1), 1);
    await this.insertOrUpdateCourtUsage(courtId, Number(courtRequirement2), 2);
    await this.insertOrUpdateCourtUsage(courtId, Number(courtRequirement3), 3);
    await this.insertOrUpdateCourtUsage(courtId, Number(courtRequirement4), 4);

    return response;
  }

  async updateCourt(
    id: number,
    updateCourtDto: UpdateCourtDto,
    courtRequirements: {
      courtRequirement1?: number;
      courtRequirement2?: number;
      courtRequirement3?: number;
      courtRequirement4?: number;
    } = {},
  ) {
    const [numberOfAffectedRows] = await this.courtRepository.update(
      updateCourtDto,
      {
        where: { id },
      },
    );

    if (numberOfAffectedRows === 0) {
      return {
        message: 'No court found with the specified ID or no changes made',
      };
    }

    const {
      courtRequirement1 = 0,
      courtRequirement2 = 0,
      courtRequirement3 = 0,
      courtRequirement4 = 0,
    } = courtRequirements;

    await this.insertOrUpdateCourtUsage(id, Number(courtRequirement1), 1);
    await this.insertOrUpdateCourtUsage(id, Number(courtRequirement2), 2);
    await this.insertOrUpdateCourtUsage(id, Number(courtRequirement3), 3);
    await this.insertOrUpdateCourtUsage(id, Number(courtRequirement4), 4);

    return {
      message: 'Court updated successfully',
      affectedRows: numberOfAffectedRows,
    };
  }

  async insertOrUpdateCourtUsage(
    courtId: number,
    usageCount: number | null,
    requirementId?: number,
  ) {
    const existingUsage = await this.courtUsageService.findOne({
      where: { courtId, courtRequirementId: requirementId },
    });

    const count = usageCount ?? 0;

    if (existingUsage) {
      await this.courtUsageService.update(existingUsage.id, {
        courtUsageCount: count,
      });
    } else {
      await this.courtUsageService.create({
        courtId,
        courtRequirementId: requirementId,
        courtUsageCount: count,
      });
    }
  }
}
