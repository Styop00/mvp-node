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
  Query,
} from '@nestjs/common';
import { CreateTournamentGroupDto } from './dto/input/create-tournament-group.dto';
import { TournamentGroupService } from './tournament-group.service';
import { TournamentGroup } from './tournament-group.model';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { UpdateTournamentGroupDto } from './dto/input/update-tournament-group.dto';
import { League } from '../leagues/leagues.model';
import { TournamentConfig } from '../tournament-configs/tournament-configs.model';
import { Op } from 'sequelize';
import { Team } from '../teams/teams.model';
import { Registration } from '../clubs/registration/registration.model';
import { Tournament } from '../tournaments/tournaments.model';

@ApiTags('Tournament groups')
@ApiBearerAuth()
@Controller({
  version: '5',
  path: 'tournament-group',
})
export class TournamentGroupController {
  constructor(
    private readonly tournamentGroupService: TournamentGroupService,
  ) {}

  @ApiOperation({
    summary: 'Create tournament group',
  })
  @ApiResponse({ status: HttpStatus.CREATED, type: TournamentGroup })
  @Post()
  create(@Body() createTournamentGroupDto: CreateTournamentGroupDto) {
    return this.tournamentGroupService.create(createTournamentGroupDto);
  }

  @ApiOperation({
    summary: 'Get all tournament groups',
  })
  @ApiResponse({ status: HttpStatus.OK, type: [TournamentGroup] })
  @Get()
  async getAll(
    @Query() queryParams: any,
  ): Promise<{ rows: TournamentGroup[]; count: number }> {
    const {
      orderBy,
      orderDirection,
      page,
      limit,
      searchTerm,
      tournamentRegistrationTypeId,
      registrationDeadLine,
      seasonSportId,
      ...query
    } = queryParams;

    let searchConditions: any = {};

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

    if (tournamentRegistrationTypeId) {
      searchConditions.tournamentRegistrationTypeId =
        tournamentRegistrationTypeId;
    }

    const includeConditions: any[] = [
      {
        model: League,
        required: true,
      },
      {
        model: TournamentConfig,
        required: true,
        where: {
          ...(seasonSportId ? { seasonSportId } : {}),
          ...(registrationDeadLine
            ? {
                registrationDeadLine: {
                  [Op.gt]: new Date(registrationDeadLine).toISOString(),
                },
              }
            : {}),
        },
      },
      {
        model: Registration,
        required: false,
      },
    ];

    return this.tournamentGroupService.findAndCountAll({
      where: searchConditions,
      order: [[orderBy ?? 'id', orderDirection ?? 'ASC']],
      limit: limit ?? 20,
      offset: ((page ?? 1) - 1) * (limit ?? 20),
      include: includeConditions,
    });
  }

  @ApiOperation({
    summary: 'Get all tournament groups names',
  })
  @ApiResponse({ status: HttpStatus.OK, type: [TournamentGroup] })
  @Get('names')
  getNames(@Query() queryParams: any): Promise<TournamentGroup[]> {
    const { seasonSportId, withTournaments, ...query } = queryParams;
    if (queryParams.seasonSportId) {
      return this.tournamentGroupService.findAll({
        where: query ?? {},
        attributes: ['id', 'name'],
        include: [
          {
            model: TournamentConfig,
            where: { seasonSportId: seasonSportId },
            required: true,
          },
          ...(withTournaments
            ? [
                {
                  model: Tournament,
                  attributes: ['alias', 'id', 'shortName'],
                },
              ]
            : []),
        ],
        order: [['name', 'ASC']],
        distinct: true,
      });
    } else {
      return this.tournamentGroupService.findAll({
        where: queryParams ?? {},
        attributes: ['id', 'name'],
      });
    }
  }

  @ApiOperation({
    summary: 'Delete tournament group',
  })
  @ApiResponse({ status: HttpStatus.OK })
  @ApiParam({
    name: 'id',
    description: 'The ID of the tournament group',
    example: '1',
  })
  @Delete(':id')
  destroy(@Param('id') id: number) {
    return this.tournamentGroupService.delete(id);
  }

  @ApiOperation({
    summary: 'Get tournament group by id',
  })
  @ApiResponse({ status: HttpStatus.OK, type: TournamentGroup })
  @ApiParam({
    name: 'id',
    description: 'The ID of the tournament group',
    example: '1',
  })
  @Get(':id')
  async getById(@Param('id') id: number): Promise<TournamentGroup> {
    const tournamentGroup = await this.tournamentGroupService.findOne({
      where: { id },
      include: [League, TournamentConfig],
    });
    if (tournamentGroup) {
      return tournamentGroup;
    }
    throw new NotFoundException('Tournament group not found');
  }

  @ApiOperation({
    summary: 'Get tournament group teams by group id',
  })
  @ApiResponse({ status: HttpStatus.OK, type: TournamentGroup })
  @ApiParam({
    name: 'id',
    description: 'The ID of the tournament group',
    example: '1',
  })
  @Get(':id/teams')
  async getTeamsByGroupId(@Param('id') id: number): Promise<TournamentGroup> {
    const tournamentGroup = await this.tournamentGroupService.findOne({
      where: { id },
      include: [Team, League],
      order: [[TournamentGroup.associations.teams, 'tournamentName', 'ASC']],
    });
    if (tournamentGroup) {
      return tournamentGroup;
    }
    throw new NotFoundException('Tournament group not found');
  }

  @ApiOperation({
    summary: 'Get possible teams which can play in tournament group',
  })
  @ApiResponse({ status: HttpStatus.OK, type: TournamentGroup })
  @ApiParam({
    name: 'id',
    description: 'The ID of the tournament group',
    example: '1',
  })
  @Get(':id/possible-teams')
  async getPossibleTeamsForGroup(@Param('id') id: number): Promise<Team[]> {
    const teams =
      await this.tournamentGroupService.getPossibleTeamsForGroup(id);
    if (teams) {
      return teams;
    }
    throw new NotFoundException('Tournament group not found');
  }

  @ApiOperation({
    summary: 'Update tournament group data',
  })
  @ApiResponse({ status: HttpStatus.OK, type: Number })
  @ApiParam({
    name: 'id',
    description: 'The ID of the tournament group',
    example: '1',
  })
  @Put(':id')
  async update(
    @Param('id') id: number,
    @Body() updateTournamentGroupDto: UpdateTournamentGroupDto,
  ): Promise<boolean> {
    return await this.tournamentGroupService.update(
      id,
      updateTournamentGroupDto,
    );
  }
}
