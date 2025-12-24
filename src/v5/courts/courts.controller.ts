import {
  Controller,
  HttpStatus,
  NotFoundException,
  Param,
  Query,
} from '@nestjs/common';
import { CourtsService } from './courts.service';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { Delete, Get } from '@nestjs/common/decorators';
import { Court } from './courts.model';
import { CourtUsage } from './court-usage/court-usage.model';
import { Op } from 'sequelize';
import { Venue } from '../venues/venues.model';
import { VenueSeasonSport } from '../venues/venue_season-sport.module';
import { ClubVenues } from '../clubs/club_venue.model';

@ApiTags('Courts')
@ApiBearerAuth()
@Controller({
  version: '5',
  path: 'courts',
})
export class CourtsController {
  constructor(private readonly courtService: CourtsService) {}

  @ApiOperation({ summary: 'Get all courts' })
  @ApiResponse({ status: HttpStatus.OK, type: [Court] })
  @Get()
  getAll(
    @Query() { limit = 10, offset = 0 },
  ): Promise<{ rows: Court[]; count: number }> {
    return this.courtService.getCourts(limit, offset);
  }

  @ApiOperation({ summary: 'Get all courts by season sport id' })
  @ApiResponse({ status: HttpStatus.OK, type: [Court] })
  @Get('all')
  async getCourtsForFilter(@Query() data: any): Promise<Court[]> {
    const venueSeasonSports = await VenueSeasonSport.findAll({
      where: {
        seasonSportId: data.seasonSportId,
      },
    });

    return await this.courtService.findAll({
      where: {
        venueId: {
          [Op.in]: venueSeasonSports.map(
            (venueSeasonSport) => venueSeasonSport.venueId,
          ),
        },
      },
      include: [Venue],
      order: [
        [Court.associations.venue, 'name', 'ASC'],
        ['name', 'ASC'],
      ],
    });
  }

  @ApiOperation({ summary: 'Get all courts for clubs by club ids' })
  @ApiResponse({ status: HttpStatus.OK, type: [Court] })
  @Get('/for-clubs')
  async getCourtsForClubs(@Query() data: any): Promise<Court[]> {
    if (typeof data.clubIds !== 'object') {
      data.clubIds = [data.clubIds];
    }
    const clubVenues = await ClubVenues.findAll({
      where: {
        clubId: { [Op.in]: data.clubIds },
      },
    });

    return await this.courtService.findAll({
      where: {
        venueId: {
          [Op.in]: clubVenues.map((clubVenue) => clubVenue.venueId),
        },
      },
      include: [Venue],
      order: [
        [Court.associations.venue, 'name', 'ASC'],
        ['name', 'ASC'],
      ],
    });
  }

  @ApiOperation({ summary: 'Delete court' })
  @ApiResponse({ status: HttpStatus.OK })
  @ApiParam({
    name: 'id',
    description: 'The ID of the court',
    example: '1',
  })
  @Delete(':id')
  destroy(@Param('id') id: number) {
    return this.courtService.delete(id);
  }

  @ApiOperation({ summary: 'Get court by id' })
  @ApiResponse({ status: HttpStatus.OK, type: Court })
  @ApiParam({
    name: 'id',
    description: 'The ID of the court',
    example: '1',
  })
  @Get(':id')
  async getById(@Param() { id }): Promise<Court> {
    const court = await this.courtService.findOne({
      where: { id: id },
      include: [CourtUsage],
    });
    if (!court) {
      throw new NotFoundException(`Court with id ${id} not found`);
    }
    return court;
  }
}
