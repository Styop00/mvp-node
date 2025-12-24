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
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { CreateReservationDto } from './dto/input/create-reservation.dto';
import { UpdateReservationDto } from './dto/input/update-reservation.dto';
import { ReservationsService } from './reservations.service';
import { Reservation } from './reservations.model';
import { ReservationType } from '../reservation-types/reservation-types.model';

@ApiTags('Reservation')
@ApiBearerAuth()
@Controller({
  version: '5',
  path: 'reservations',
})
export class ReservationsController {
  constructor(private readonly reservationsService: ReservationsService) {}

  @ApiOperation({
    summary: 'Create reservation',
  })
  @ApiResponse({ status: HttpStatus.CREATED, type: Reservation })
  @Post()
  create(
    @Body()
    createReservationDto: CreateReservationDto,
  ) {
    return this.reservationsService.createReservation(createReservationDto);
  }

  @ApiOperation({
    summary: 'Get all reservation',
  })
  @ApiResponse({ status: HttpStatus.OK, type: [Reservation] })
  @Get()
  getAll(@Query() queryParams: any): Promise<Reservation[]> {
    const { orderBy, orderDirection, ...query } = queryParams;

    const order = [];
    if (orderBy === 'type') {
      order.push([
        Reservation.associations.type,
        'text',
        orderDirection ?? 'ASC',
      ]);
    } else {
      order.push([orderBy ?? 'id', orderDirection ?? 'ASC']);
    }

    return this.reservationsService.findAll({
      where: {
        ...query,
      },
      include: [ReservationType],
      order: order,
    });
  }

  @ApiOperation({
    summary: 'Delete reservation',
  })
  @ApiResponse({ status: HttpStatus.OK })
  @ApiParam({
    name: 'id',
    description: 'The ID of the reservation',
    example: '1',
  })
  @Delete(':id')
  destroy(@Param('id') id: number) {
    return this.reservationsService.update(id, { isDeleted: true });
  }

  @ApiOperation({
    summary: 'Get reservation by id',
  })
  @ApiResponse({ status: HttpStatus.OK, type: Reservation })
  @ApiParam({
    name: 'id',
    description: 'The ID of the reservation',
    example: '1',
  })
  @Get(':id')
  async getById(@Param('id') id: number): Promise<Reservation> {
    const reservation = await this.reservationsService.findOne({
      where: { id },
    });
    if (reservation) {
      return reservation;
    }
    throw new NotFoundException('Reservation not found');
  }

  @ApiOperation({
    summary: 'Update reservation data',
  })
  @ApiResponse({ status: HttpStatus.OK, type: Number })
  @ApiParam({
    name: 'id',
    description: 'The ID of the reservation',
    example: '1',
  })
  @Put(':id')
  async update(
    @Param('id') id: number,
    @Body()
    updateReservationDto: UpdateReservationDto,
  ) {
    return await this.reservationsService.updateReservation(
      id,
      updateReservationDto,
    );
  }
}
