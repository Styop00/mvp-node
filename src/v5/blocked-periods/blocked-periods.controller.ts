import {
  Body,
  Controller,
  Delete,
  Get,
  HttpStatus,
  NotFoundException,
  Param,
  Post,
  Put,
  Query,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { RolesGuard } from '../../auth/guards/can-activate.guard';
import { Roles } from '../../../libs/decorators/roles.decorator';
import { RolesEnum } from '../../../libs/enums/role.enum';
import { Op } from 'sequelize';
import { BlockedPeriodsService } from './blocked-periods.service';
import { BlockedPeriod } from './blocked-periods.model';
import UpdateBlockedPeriodDto from './dto/input/update-blocked_period.input.dto';
import CreateBlockedPeriodDto from './dto/input/create-blocked_period.input.dto';
import { TournamentGroup } from '../tournament-group/tournament-group.model';
import { BlockedPeriodTournamentGroup } from "./blocked-periods-tournament-groups.module";

@ApiTags('Blocked periods')
@ApiBearerAuth()
@Controller({
  version: '5',
  path: 'blocked-periods',
})
export class BlockedPeriodsController {
  constructor(private readonly blockedPeriodsService: BlockedPeriodsService) {}

  @ApiOperation({
    summary: 'Create blocked period',
  })
  @ApiResponse({ status: HttpStatus.CREATED, type: BlockedPeriod })
  @Post()
  @UseGuards(RolesGuard)
  @Roles(RolesEnum.CLUB_MANAGER, RolesEnum.SUPER_ADMIN)
  create(@Body() createBlockedPeriodDto: CreateBlockedPeriodDto) {
    return this.blockedPeriodsService.create(createBlockedPeriodDto);
  }

  @ApiOperation({
    summary: 'Get all blocked periods',
  })
  @ApiResponse({ status: HttpStatus.OK, type: [BlockedPeriod] })
  @Get()
  async getAll(
    @Query() queryParams: any,
  ): Promise<{ rows: BlockedPeriod[]; count: number }> {
    const {
      orderBy,
      orderDirection,
      page,
      limit,
      searchTerm,
      groupId,
      range,
      ...query
    } = queryParams;

    const order = [];
    const conditions = { [Op.and]: [], ...query };
    if (searchTerm) {
      conditions[Op.and].push({
        [Op.or]: {
          title: { [Op.iLike]: `%${searchTerm}%` },
          description: { [Op.iLike]: `%${searchTerm}%` },
        },
      });
    }

    if (range && range.length === 2) {
      conditions[Op.and].push({
        [Op.or]: [
          {
            startDate: { [Op.gte]: range[0], [Op.lte]: range[1] },
          },
          {
            endDate: { [Op.gte]: range[0], [Op.lte]: range[1] },
          },
          {
            startDate: { [Op.lte]: range[0] },
            endDate: { [Op.gte]: range[1] },
          },
        ],
      });
    }

    order.push([orderBy ?? 'id', orderDirection ?? 'ASC']);

    return this.blockedPeriodsService.findAndCountAll({
      where: {
        ...conditions,
      },
      include: [
        groupId
          ? {
              model: BlockedPeriodTournamentGroup,
              where: { tournamentGroupId: groupId },
              required: !!groupId,
            }
          : TournamentGroup,
        TournamentGroup,
      ],
      order: order,
      limit: limit ?? 20,
      offset: ((page ?? 1) - 1) * (limit ?? 20),
    });
  }

  @ApiOperation({
    summary: 'Delete blocked period',
  })
  @ApiResponse({ status: HttpStatus.OK })
  @ApiParam({
    name: 'id',
    description: 'The ID of the blocked period',
    example: '1',
  })
  @UseGuards(RolesGuard)
  @Roles(RolesEnum.CLUB_MANAGER, RolesEnum.SUPER_ADMIN)
  @Delete(':id')
  destroy(@Param('id') id: number) {
    return this.blockedPeriodsService.delete(id);
  }

  @ApiOperation({
    summary: 'Get blocked period by id',
  })
  @ApiResponse({ status: HttpStatus.OK, type: BlockedPeriod })
  @ApiParam({
    name: 'id',
    description: 'The ID of the blocked period',
    example: '1',
  })
  @Get(':id')
  async getById(@Param('id') id: number): Promise<BlockedPeriod> {
    const blockedPeriod = await this.blockedPeriodsService.findOne({
      where: { id },
      include: [TournamentGroup],
    });
    if (blockedPeriod) {
      return blockedPeriod;
    }
    throw new NotFoundException('Blocked period not found');
  }

  @ApiOperation({
    summary: 'Update blocked period data',
  })
  @ApiResponse({ status: HttpStatus.OK, type: Number })
  @ApiParam({
    name: 'id',
    description: 'The ID of the blocked period',
    example: '1',
  })
  @UseGuards(RolesGuard)
  @Roles(RolesEnum.CLUB_MANAGER, RolesEnum.SUPER_ADMIN)
  @Put(':id')
  async update(
    @Param('id') id: number,
    @Body()
    updateBlockedPeriodDto: UpdateBlockedPeriodDto,
  ): Promise<boolean> {
    return await this.blockedPeriodsService.updatePeriod(
      +id,
      updateBlockedPeriodDto,
    );
  }
}
