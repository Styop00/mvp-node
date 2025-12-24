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
  Req,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { TimeSlotsService } from './time-slots.service';
import { TimeSlot } from './time-slots.model';
import UpdateTimeSlotDto from './dto/input/update-time_slot.input.dto';
import CreateTimeSlotDto from './dto/input/create-time_slot.input.dto';
import { RolesGuard } from '../../auth/guards/can-activate.guard';
import { Roles } from '../../../libs/decorators/roles.decorator';
import { RolesEnum } from '../../../libs/enums/role.enum';
import { Court } from '../courts/courts.model';
import { Request } from 'express';
import { Club } from '../clubs/clubs.model';
import { User } from '../users/users.model';
import { Op } from 'sequelize';
import { Venue } from '../venues/venues.model';
import { Reservation } from '../reservations/reservations.model';
import { VenuesService } from '../venues/venues.service';

@ApiTags('Time Slots')
@ApiBearerAuth()
@Controller({
  version: '5',
  path: 'time-slots',
})
export class TimeSlotsController {
  constructor(
    private readonly timeSlotsService: TimeSlotsService,
    private readonly venuesService: VenuesService,
  ) {}

  @ApiOperation({
    summary: 'Create time slot',
  })
  @ApiResponse({ status: HttpStatus.CREATED, type: TimeSlot })
  @Post()
  @UseGuards(RolesGuard)
  @Roles(RolesEnum.CLUB_MANAGER, RolesEnum.SUPER_ADMIN)
  create(@Body() createTimeSlotDto: CreateTimeSlotDto) {
    return this.timeSlotsService.createTimeSlot(createTimeSlotDto);
  }

  @ApiOperation({
    summary: 'Get all time slots',
  })
  @ApiResponse({ status: HttpStatus.OK, type: [TimeSlot] })
  @Get()
  async getAll(
    @Req() req: Request,
    @Query() queryParams: any,
  ): Promise<{ rows: TimeSlot[]; count: number }> {
    const {
      orderBy,
      orderDirection,
      page,
      limit,
      period,
      searchTerm,
      venueId,
      ...query
    } = queryParams;

    const user = req.user as User;
    const isAdmin = user.roles.find(
      (role) =>
        role.description === RolesEnum.SUPER_ADMIN ||
        role.description === RolesEnum.ASSOCIATION_ADMIN,
    );
    const order = [];
    const conditions = { [Op.and]: [], ...query };

    if (isAdmin) {
      conditions[Op.and].push({
        clubId: { [Op.is]: null },
      });
    } else {
      const clubIds = user.userRoles
        .filter((userRole) => userRole.roleId === 1)
        .map((userRole) => userRole.clubId);
      conditions[Op.and].push({
        clubId: { [Op.in]: clubIds },
      });
    }

    if (venueId) {
      const venue = await this.venuesService.findOne({
        where: {
          id: venueId,
        },
        include: [Court],
      });

      conditions[Op.and].push({
        courtId: {
          [Op.in]: venue.courts.map((court) => court.id),
        },
      });
    }

    if (orderBy === 'court') {
      order.push([
        TimeSlot.associations.court,
        Court.associations.venue,
        'name',
        orderDirection ?? 'ASC',
      ]);
    } else if (orderBy === 'club') {
      order.push([TimeSlot.associations.club, 'name', orderDirection ?? 'ASC']);
    } else {
      order.push([orderBy ?? 'id', orderDirection ?? 'ASC']);
    }

    order.push([TimeSlot.associations.reservations, 'startTime', 'asc']);

    if (period && period.length === 2) {
      conditions[Op.and].push({
        date: {
          [Op.gte]: period[0],
          [Op.lte]: period[1],
        },
      });
    }

    return this.timeSlotsService.findAndCountAll({
      where: {
        ...conditions,
      },
      order: order,
      limit: limit ?? 20,
      offset: ((page ?? 1) - 1) * (limit ?? 20),
      include: [
        {
          model: Court,
          include: [Venue],
        },
        Club,
        {
          model: Reservation,
          where: {
            isDeleted: false,
            ...(searchTerm
              ? {
                  text: { [Op.iLike]: `%${searchTerm}%` },
                }
              : {}),
          },
          required: !!searchTerm,
        },
      ],
    });
  }

  @ApiOperation({
    summary: 'Delete time slot',
  })
  @ApiResponse({ status: HttpStatus.OK })
  @ApiParam({
    name: 'id',
    description: 'The ID of the time slot',
    example: '1',
  })
  @UseGuards(RolesGuard)
  @Roles(RolesEnum.CLUB_MANAGER, RolesEnum.SUPER_ADMIN)
  @Delete(':id')
  destroy(@Param('id') id: number) {
    return this.timeSlotsService.delete(id);
  }

  @ApiOperation({
    summary: 'Get time slot by id',
  })
  @ApiResponse({ status: HttpStatus.OK, type: TimeSlot })
  @ApiParam({
    name: 'id',
    description: 'The ID of the time slot',
    example: '1',
  })
  @Get(':id')
  async getById(@Param('id') id: number): Promise<TimeSlot> {
    const timeSlot = await this.timeSlotsService.findOne({
      where: { id },
      include: [Court],
    });
    if (timeSlot) {
      return timeSlot;
    }
    throw new NotFoundException('Time slot not found');
  }

  @ApiOperation({
    summary: 'Update time slot data',
  })
  @ApiResponse({ status: HttpStatus.OK, type: Number })
  @ApiParam({
    name: 'id',
    description: 'The ID of the time slot',
    example: '1',
  })
  @UseGuards(RolesGuard)
  @Roles(RolesEnum.CLUB_MANAGER, RolesEnum.SUPER_ADMIN)
  @Put(':id')
  async update(
    @Param('id') id: number,
    @Body()
    updateTimeSlotDto: UpdateTimeSlotDto,
  ): Promise<boolean> {
    return await this.timeSlotsService.update(id, updateTimeSlotDto);
  }
}
