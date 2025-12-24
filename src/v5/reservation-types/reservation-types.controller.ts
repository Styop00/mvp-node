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
import { ReservationTypesService } from './reservation-types.service';
import { CreateReservationTypeDto } from './dto/input/create-reservation-type.dto';
import { UpdateReservationTypeDto } from './dto/input/update-reservation-type.dto';
import { ReservationType } from './reservation-types.model';

@ApiTags('Reservation Types')
@ApiBearerAuth()
@Controller({
  version: '5',
  path: 'reservation-types',
})
export class ReservationTypesController {
  constructor(
    private readonly reservationTypesService: ReservationTypesService,
  ) {}

  @ApiOperation({
    summary: 'Create reservation type',
  })
  @ApiResponse({ status: HttpStatus.CREATED, type: ReservationType })
  @UseGuards(RolesGuard)
  @Roles(RolesEnum.SUPER_ADMIN)
  @Post()
  create(
    @Body()
    createReservationTypeDto: CreateReservationTypeDto,
  ) {
    return this.reservationTypesService.create(createReservationTypeDto);
  }

  @ApiOperation({
    summary: 'Get all reservation types',
  })
  @ApiResponse({ status: HttpStatus.OK, type: [ReservationType] })
  @Get()
  getAll(): Promise<ReservationType[]> {
    return this.reservationTypesService.findAll({
      order: [['id', 'asc']],
    });
  }

  @ApiOperation({
    summary: 'Delete reservation type',
  })
  @ApiResponse({ status: HttpStatus.OK })
  @ApiParam({
    name: 'id',
    description: 'The ID of the reservation type',
    example: '1',
  })
  @UseGuards(RolesGuard)
  @Roles(RolesEnum.SUPER_ADMIN)
  @Delete(':id')
  destroy(@Param('id') id: number) {
    return this.reservationTypesService.delete(id);
  }

  @ApiOperation({
    summary: 'Get reservation type by id',
  })
  @ApiResponse({ status: HttpStatus.OK, type: ReservationType })
  @ApiParam({
    name: 'id',
    description: 'The ID of the reservation type',
    example: '1',
  })
  @Get(':id')
  async getById(@Param('id') id: number): Promise<ReservationType> {
    const reservationType = await this.reservationTypesService.findOne({
      where: { id },
    });
    if (reservationType) {
      return reservationType;
    }
    throw new NotFoundException('Reservation type not found');
  }

  @ApiOperation({
    summary: 'Update reservation type data',
  })
  @ApiResponse({ status: HttpStatus.OK, type: Number })
  @ApiParam({
    name: 'id',
    description: 'The ID of the reservation type',
    example: '1',
  })
  @UseGuards(RolesGuard)
  @Roles(RolesEnum.SUPER_ADMIN)
  @Put(':id')
  async update(
    @Param('id') id: number,
    @Body()
    updateReservationTypeDto: UpdateReservationTypeDto,
  ): Promise<boolean> {
    return await this.reservationTypesService.update(
      id,
      updateReservationTypeDto,
    );
  }
}
