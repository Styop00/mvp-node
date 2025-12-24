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
  Query, Req
} from "@nestjs/common";
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { CreateTeamDto } from './dto/input/create-team.input.dto';
import { UpdateTeamDto } from './dto/input/update-team.input.dto';
import { TeamsService } from './teams.service';
import { Team } from './teams.model';
import { TeamSeasonSport } from './team-seasonSport.module';
import { Op } from 'sequelize';
import { TournamentGroup } from '../tournament-group/tournament-group.model';
import { Tournament } from '../tournaments/tournaments.model';
import { Club } from '../clubs/clubs.model';
import { User } from '../users/users.model';
import { SeasonSport } from '../sports/season-sport/season-sport.model';
import { UsersService } from '../users/users.service';
import { Request } from "express";
import { AddUserInputDto } from "./dto/input/add-user.input.dto";

@ApiTags('Teams')
@ApiBearerAuth()
@Controller({
  version: '5',
  path: 'teams',
})
export class TeamsController {
  constructor(
    private readonly teamService: TeamsService,
    private readonly userService: UsersService,
  ) {}

  @ApiOperation({
    summary: 'Create team',
  })
  @ApiResponse({ status: HttpStatus.CREATED, type: Team })
  @Post()
  async create(@Body() createTeamDto: CreateTeamDto) {
    const team = await this.teamService.create(createTeamDto);
    if (createTeamDto.seasonSportId) {
      await TeamSeasonSport.create({
        teamId: team.id,
        seasonSportId: createTeamDto.seasonSportId,
      });
    }

    return team;
  }

  @ApiOperation({
    summary: 'Get all teams',
  })
  @ApiResponse({ status: HttpStatus.OK, type: [Team] })
  @Get()
  getAll(@Query() queryParams: any): Promise<{ rows: Team[]; count: number }> {
    const {
      orderBy,
      orderDirection,
      page,
      limit,
      seasonSportId,
      searchTerm,
      clubId,
      teamIds,
      ...query
    } = queryParams;
    let searchConditions: any = {};

    if (searchTerm) {
      searchConditions = {
        [Op.or]: [
          { localName: { [Op.iLike]: `%${searchTerm}%` } },
          { tournamentName: { [Op.iLike]: `%${searchTerm}%` } },
        ],
        ...query,
      };
    } else {
      searchConditions = query;
    }

    if (clubId) {
      if (Array.isArray(clubId)) {
        searchConditions = {
          clubId: { [Op.in]: clubId },
          ...searchConditions,
        };
      } else {
        searchConditions = {
          clubId: clubId,
          ...searchConditions,
        };
      }
    }

    if (teamIds) {
      const teamIdsArray = Array.isArray(teamIds)
        ? teamIds
        : JSON.parse(teamIds);
      if (Array.isArray(teamIdsArray) && teamIdsArray.length > 0) {
        searchConditions.id = { [Op.in]: teamIdsArray };
      }
    }

    return this.teamService.findAndCountAll({
      where: searchConditions,
      include: [
        Team.associations.teamStaff,
        {
          model: TeamSeasonSport,
          where: { seasonSportId: seasonSportId },
          required: true,
        },
        {
          model: TournamentGroup,
          attributes: ['name'],
        },
        Club,
      ],
      order: [
        [orderBy ? orderBy : 'id', orderDirection ? orderDirection : 'ASC'],
      ],
      limit: limit ? limit : 20,
      offset: ((page ? page : 1) - 1) * (limit ? limit : 20),
    });
  }

  @ApiOperation({
    summary: 'Get all team names',
  })
  @ApiResponse({ status: HttpStatus.OK, type: [Team] })
  @Get('names')
  getNames(@Query() queryParams: any): Promise<Team[]> {
    const { orderBy, orderDirection, seasonSportId, ...query } = queryParams;

    return this.teamService.findAll({
      where: query,
      include: [
        Team.associations.teamStaff,
        {
          model: TeamSeasonSport,
          where: { seasonSportId: seasonSportId },
          required: true,
        },
      ],
      attributes: ['id', 'localName', 'tournamentName'],
      distinct: true,
      order: [[orderBy ?? 'id', orderDirection ?? 'ASC']],
    });
  }

  @ApiOperation({
    summary: 'Attach tournament groups to team',
  })
  @ApiResponse({ status: HttpStatus.OK, type: [Team] })
  @Post(':id/attach-groups')
  async attachTeamsToTournamentGroups(
    @Param('id') id: number,
    @Body() tournamentGroups: [number],
  ) {
    return await this.teamService.attachGroups(id, tournamentGroups);
  }

  @ApiOperation({
    summary: 'Remove team from tournament',
  })
  @ApiResponse({ status: HttpStatus.OK, type: [Team] })
  @Delete('tournaments/:teamTournamentId')
  async removeTeamFromTournament(@Param('teamTournamentId') id: number) {
    return await this.teamService.removeTeamFromTournament(id);
  }

  @ApiOperation({
    summary: 'Attach tournament groups to team',
  })
  @ApiResponse({ status: HttpStatus.OK, type: [Team] })
  @Post(':id/attach-tournament/:tournamentId')
  async attachTeamsToTournament(
    @Param('id') id: number,
    @Param('tournamentId') tournamentId: number,
    @Body() data: any,
  ) {
    return await this.teamService.attachTournament(id, tournamentId, data);
  }

  @ApiOperation({
    summary: 'Delete team',
  })
  @ApiResponse({ status: HttpStatus.OK })
  @ApiParam({
    name: 'id',
    description: 'The ID of the team',
    example: '1',
  })
  @Delete(':id')
  destroy(@Param('id') id: number) {
    return this.teamService.delete(id);
  }

  @ApiOperation({
    summary: 'Get team by id',
  })
  @ApiResponse({ status: HttpStatus.OK, type: Team })
  @ApiParam({
    name: 'id',
    description: 'The ID of the team',
    example: '1',
  })
  @Get(':id')
  async getById(@Param('id') id: number): Promise<object> {
    const team = await this.teamService.findOne({
      where: { id },
      include: [TournamentGroup, Tournament],
    });
    if (team) {
      return team;
    }
    throw new NotFoundException('Team not found');
  }

  @ApiOperation({ summary: 'Get team users by id' })
  @ApiResponse({ status: HttpStatus.OK, type: [User] })
  @ApiParam({
    name: 'id',
    description: 'The ID of the team',
    example: '1',
  })
  @Get(':id/users')
  async getTeamUsersByClubId(
    @Param() { id },
    @Query() data: any,
  ): Promise<{ rows: User[]; count: number }> {
    const { seasonSportId, orderBy, orderDirection, page, limit, searchTerm } =
      data;
    const team = await this.teamService.findOne({
      where: { id: id },
      include: [
        {
          model: SeasonSport,
          where: { id: seasonSportId },
          required: true,
        },
      ],
    });
    if (!team) {
      throw new NotFoundException('Team not found');
    }

    return await this.userService.findAndCountAllClubOrTeamUsers({
      orderBy,
      orderDirection,
      teamId: id,
      page,
      limit,
      searchTerm,
      seasonSportId,
    });
  }

  @ApiOperation({
    summary: 'Update team data',
  })
  @ApiResponse({ status: HttpStatus.OK, type: Number })
  @ApiParam({
    name: 'id',
    description: 'The ID of the team',
    example: '1',
  })
  @Put(':id')
  async update(
    @Param('id') id: number,
    @Body() updateTeamDto: UpdateTeamDto,
  ): Promise<boolean> {
    return await this.teamService.update(id, updateTeamDto);
  }

  @ApiOperation({
    summary: 'Update team data',
  })
  @ApiResponse({ status: HttpStatus.OK, type: Number })
  @ApiParam({
    name: 'id',
    description: 'The ID of the team',
    example: '1',
  })
  @Post(':id/add-user')
  async addUserToTeam(
    @Param('id') id: number,
    @Body() addUserToTeamDto: AddUserInputDto,
    @Req() req: Request,
  ) {
    const user = req.user as User;
    return await this.teamService.addUserToTeam(id, addUserToTeamDto, user);
  }
}
