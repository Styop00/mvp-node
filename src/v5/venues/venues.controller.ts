import { Club } from './../clubs/clubs.model';
import {
  Body,
  Controller,
  Delete,
  Get,
  Post,
  Put,
  Param,
  HttpStatus,
  NotFoundException,
  UseGuards,
  Query,
} from '@nestjs/common';
import { CreateVenueDto } from './dto/input/create-venue.dto';
import { VenuesService } from './venues.service';
import { Venue } from './venues.model';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { UpdateVenueDto } from './dto/input/update-venue.dto';
import { RolesGuard } from 'src/auth/guards/can-activate.guard';
import { Roles } from 'libs/decorators/roles.decorator';
import { RolesEnum } from 'libs/enums/role.enum';
import { ClubVenues } from '../clubs/club_venue.model';
import { Court } from '../courts/courts.model';
import { CourtUsage } from '../courts/court-usage/court-usage.model';
import { VenueSeasonSport } from './venue_season-sport.module';

@ApiTags('Venues')
@ApiBearerAuth()
@UseGuards(RolesGuard)
@Roles(RolesEnum.ASSOCIATION_ADMIN, RolesEnum.SUPER_ADMIN)
@Controller({
  version: '5',
  path: 'venues',
})
export class VenuesController {
  constructor(private readonly venuesService: VenuesService) {}

  @ApiOperation({
    summary: 'Create venue',
    description: 'Accessible by Association ADMIN role only',
  })
  @ApiResponse({ status: HttpStatus.CREATED, type: Venue })
  @Post()
  create(
    @Body() createVenueDto: CreateVenueDto,
    @Query('seasonSportId') seasonSportId: number,
  ) {
    return this.venuesService.createVenue(createVenueDto, seasonSportId);
  }

  @ApiOperation({
    summary: 'Get all venues',
    description: 'Accessible by Association ADMIN role only',
  })
  @ApiResponse({ status: HttpStatus.OK, type: [Venue] })
  @Get()
  async getVenues(
    @Query() queryParams: any,
  ): Promise<{ rows: Venue[]; count: number }> {
    return this.venuesService.findAndCountAll(queryParams);
  }

  @ApiOperation({
    summary: 'Get all venues without pagination',
    description: 'Get all venues without pagination with Courts',
  })
  @ApiResponse({ status: HttpStatus.OK, type: [Venue] })
  @Get('all')
  async getAllVenues(@Query() queryParams: any): Promise<Venue[]> {
    const { seasonSportId } = queryParams;
    return this.venuesService.findAll({
      include: [
        { model: Court, order: [['id', 'ASC']] },
        {
          model: VenueSeasonSport,
          where: seasonSportId ? { seasonSportId } : {},
          required: !!seasonSportId,
        },
      ],
      order: [['name']],
    });
  }

  @ApiOperation({
    summary: 'Delete venue',
    description: 'Accessible by Association ADMIN role only',
  })
  @ApiResponse({ status: HttpStatus.OK })
  @ApiParam({
    name: 'id',
    description: 'The ID of the venue',
    example: '1',
  })
  @Delete(':id')
  destroy(@Param('id') id: number) {
    return this.venuesService.delete(id);
  }

  @ApiOperation({
    summary: 'Get venue by id',
  })
  @ApiResponse({ status: HttpStatus.OK, type: Venue })
  @ApiParam({
    name: 'id',
    description: 'The ID of the venue',
    example: '1',
  })
  @Get(':id')
  async getById(@Param('id') id: number): Promise<Venue> {
    const venue = await this.venuesService.findOne({
      where: { id },
      include: [
        { model: ClubVenues, include: [Club] },
        { model: Court, include: [CourtUsage] },
      ],
    });
    if (venue) {
      return venue;
    }
    throw new NotFoundException('Venue not found');
  }

  @ApiOperation({
    summary: 'Update venue data',
    description: 'Accessible by Association ADMIN role only',
  })
  @ApiResponse({ status: HttpStatus.OK, type: Number })
  @ApiParam({
    name: 'id',
    description: 'The ID of the venue',
    example: '1',
  })
  @Put(':id')
  async update(
    @Param('id') id: number,
    @Body() updateVenueDto: UpdateVenueDto,
  ) {
    return await this.venuesService.updateVenue(id, updateVenueDto);
  }
}
