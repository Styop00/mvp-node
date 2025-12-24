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
import { ApiOperation, ApiParam, ApiResponse } from '@nestjs/swagger';
import { TournamentsService } from './tournaments.service';
import { Tournament } from './tournaments.model';
import { CreateTournamentDto } from './dto/input/create-tournament.dto';
import { UpdateTournamentDto } from './dto/input/update-tournament.dto';
import { Op } from 'sequelize';
import { Region } from '../regions/regions.model';
import { Pool } from '../pools/pools.model';
import { Round } from '../rounds/rounds.model';
import { Team } from '../teams/teams.model';
import { TournamentGroup } from '../tournament-group/tournament-group.model';

@Controller({
  version: '5',
  path: 'tournaments',
})
export class TournamentsController {
  constructor(private readonly tournamentsService: TournamentsService) {}

  @ApiOperation({
    summary: 'Create tournament',
  })
  @ApiResponse({ status: HttpStatus.CREATED, type: Tournament })
  @Post()
  async create(@Body() createTournamentDto: CreateTournamentDto) {
    return await this.tournamentsService.create(createTournamentDto);
  }

  @ApiOperation({
    summary: 'Get all tournaments',
  })
  @ApiResponse({ status: HttpStatus.OK, type: [Tournament] })
  @Get()
  getAll(
    @Query() queryParams: any,
  ): Promise<{ rows: Tournament[]; count: number }> {
    const { orderBy, orderDirection, page, limit, searchTerm, ...query } =
      queryParams;

    let searchConditions = {};
    if (searchTerm) {
      searchConditions = {
        [Op.or]: [
          { name: { [Op.iLike]: `%${searchTerm}%` } },
          { shortName: { [Op.iLike]: `%${searchTerm}%` } },
        ],
        ...query,
      };
    } else {
      searchConditions = query;
    }
    return this.tournamentsService.findAndCountAll({
      where: searchConditions ?? {},
      order: [[orderBy ?? 'id', orderDirection ?? 'ASC']],
      limit: limit ?? 20,
      offset: ((page ?? 1) - 1) * (limit ?? 20),
      include: [Region],
    });
  }

  @ApiOperation({
    summary: 'Delete tournament',
  })
  @ApiResponse({ status: HttpStatus.OK })
  @ApiParam({
    name: 'id',
    description: 'The ID of the tournament',
    example: '1',
  })
  @Delete(':id')
  destroy(@Param('id') id: number) {
    return this.tournamentsService.delete(id);
  }

  @ApiOperation({
    summary: 'Get tournament by id',
  })
  @ApiResponse({ status: HttpStatus.OK, type: Tournament })
  @ApiParam({
    name: 'id',
    description: 'The ID of the tournament',
    example: '1',
  })
  @Get(':id')
  async getById(@Param('id') id: number): Promise<object> {
    const tournament = await this.tournamentsService.findOne({
      where: { id },
      include: [Region, Pool, Round, Team],
      order: [
        [{ model: Pool, as: 'pools' }, 'id', 'ASC'],
        [{ model: Round, as: 'rounds' }, 'id', 'ASC'],
      ],
    });
    if (tournament) {
      return tournament;
    }
    throw new NotFoundException('Tournament not found');
  }

  @ApiOperation({
    summary: 'Update tournament data',
  })
  @ApiResponse({ status: HttpStatus.OK, type: Number })
  @ApiParam({
    name: 'id',
    description: 'The ID of the tournament',
    example: '1',
  })
  @Put(':id')
  async update(
    @Param('id') id: number,
    @Body() updateTournamentDto: UpdateTournamentDto,
  ): Promise<boolean> {
    return await this.tournamentsService.update(id, updateTournamentDto);
  }

  @ApiOperation({
    summary: 'Get possible teams which can play in tournament',
  })
  @ApiResponse({ status: HttpStatus.OK, type: TournamentGroup })
  @ApiParam({
    name: 'id',
    description: 'The ID of the tournament group',
    example: '1',
  })
  @Get(':id/possible-teams')
  async getPossibleTeamsForTournament(
    @Param('id') id: number,
  ): Promise<Team[]> {
    const teams =
      await this.tournamentsService.getPossibleTeamsForTournament(id);
    if (teams) {
      return teams;
    }
    throw new NotFoundException('Tournament group not found');
  }
}
