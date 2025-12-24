import {
  Body,
  Controller,
  HttpStatus,
  NotFoundException,
  Param,
  Post,
  Query,
  Req,
} from '@nestjs/common';
import { ClubsService } from './clubs.service';
import { CreateClubDto } from './dto/create-club.dto';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { Club } from './clubs.model';
import { Delete, Get, Put } from '@nestjs/common/decorators';
import { UpdateClubDto } from './dto/update-club.dto';
import { ClubSeasonSport } from './club_season-sport.model';
import { Op } from 'sequelize';
import { TeamTournament } from '../teams/team-tournament.module';
import { Team } from '../teams/teams.model';
import { TeamTournamentGroup } from '../teams/team-tournamentGroup.module';
import { User } from '../users/users.model';
import { SeasonSport } from '../sports/season-sport/season-sport.model';
import { UsersService } from '../users/users.service';
import { AddUserDto } from './dto/add-user.dto';
import { Request } from 'express';

@ApiBearerAuth()
@ApiTags('Clubs')
@Controller({
  version: '5',
  path: 'clubs',
})
export class ClubsController {
  constructor(
    private readonly clubService: ClubsService,
    private readonly userService: UsersService,
  ) {}

  @ApiOperation({ summary: 'Create club' })
  @ApiResponse({ status: HttpStatus.CREATED, type: Club })
  @Post()
  async create(
    @Body() createClubDto: CreateClubDto,
    @Query('seasonSportId') seasonSportId: string,
  ) {
    const numberSeasonSportId = Number(seasonSportId);
    return await this.clubService.createClub(
      createClubDto,
      numberSeasonSportId,
    );
  }

  @ApiOperation({
    summary: 'Get all clubs with pagination',
  })
  @ApiResponse({ status: HttpStatus.OK, type: [Club] })
  @Get()
  async getClubs(
    @Query() queryParams: any,
  ): Promise<{ rows: Club[]; count: number }> {
    return this.clubService.findAndCountAll(queryParams);
  }

  @ApiOperation({
    summary: 'Get all clubs',
  })
  @ApiResponse({ status: HttpStatus.OK, type: [Club] })
  @Get('all')
  async getAllClubs(@Query() queryParams: any): Promise<Club[]> {
    const {
      seasonSportId,
      clubIds,
      tournamentId,
      tournamentGroupId,
      ...query
    } = queryParams;
    const searchConditions: any = { ...query };

    if (clubIds) {
      const clubIdsArray = Array.isArray(clubIds) ? clubIds : [clubIds];
      if (Array.isArray(clubIdsArray) && clubIdsArray.length > 0) {
        searchConditions.id = { [Op.in]: clubIdsArray };
      }
    }

    if (tournamentId) {
      const tournamentTeams = await TeamTournament.findAll({
        where: {
          tournamentId: tournamentId,
        },
        include: [Team],
      });

      const tournamentClubIds = [];

      tournamentTeams.forEach((tournamentTeam) => {
        tournamentClubIds.push(tournamentTeam.team.clubId);
      });

      searchConditions.id = { [Op.in]: tournamentClubIds };
    }

    if (tournamentGroupId) {
      const tournamentGroupTeams = await TeamTournamentGroup.findAll({
        where: {
          tournamentGroupId: tournamentGroupId,
        },
        include: [Team],
      });

      const groupClubIds = [];

      tournamentGroupTeams.forEach((tournamentGroupTeam) => {
        groupClubIds.push(tournamentGroupTeam.team.clubId);
      });

      searchConditions.id = { [Op.in]: groupClubIds };
    }

    return await this.clubService.findAll({
      where: { ...searchConditions },
      include: [
        ...(seasonSportId
          ? [
              {
                model: ClubSeasonSport,
                where: { seasonSportId: seasonSportId },
                required: true,
              },
            ]
          : []),
      ],
    });
  }

  @ApiOperation({ summary: 'Delete club' })
  @ApiResponse({ status: HttpStatus.OK })
  @ApiParam({
    name: 'id',
    description: 'The ID of the club',
    example: '1',
  })
  @Delete(':id')
  destroy(@Param('id') id: number) {
    return this.clubService.delete(id);
  }

  @ApiOperation({ summary: 'Get club by id' })
  @ApiResponse({ status: HttpStatus.OK, type: Club })
  @ApiParam({
    name: 'id',
    description: 'The ID of the club',
    example: '1',
  })
  @Get(':id')
  async getById(@Param() { id }): Promise<Club> {
    const club = await this.clubService.findOne({ where: { id: id } });
    if (!club) {
      throw new NotFoundException(`Club with id ${id} not found`);
    }
    return club;
  }

  @ApiOperation({ summary: 'Get club users by id' })
  @ApiResponse({ status: HttpStatus.OK, type: [User] })
  @ApiParam({
    name: 'id',
    description: 'The ID of the club',
    example: '1',
  })
  @Get(':id/users')
  async getClubUsersByClubId(
    @Param() { id },
    @Query() data: any,
  ): Promise<{ rows: User[]; count: number }> {
    const {
      seasonSportId,
      orderBy,
      orderDirection,
      page,
      limit,
      searchTerm,
      roles,
    } = data;

    const club = await this.clubService.findOne({
      where: { id: id },
      include: [
        {
          model: SeasonSport,
          where: { id: seasonSportId },
          required: true,
        },
      ],
    });
    if (!club) {
      throw new NotFoundException(`Club with id ${id} not found`);
    }

    return await this.userService.findAndCountAllClubOrTeamUsers({
      orderBy,
      orderDirection,
      clubId: id,
      page,
      limit,
      searchTerm,
      seasonSportId,
      roles,
    });
  }

  @ApiOperation({ summary: 'Get all club users by id' })
  @ApiResponse({ status: HttpStatus.OK, type: [User] })
  @ApiParam({
    name: 'id',
    description: 'The ID of the club',
    example: '1',
  })
  @Get(':id/users/all')
  async getAllClubUsersByClubId(@Param() { id }, @Query() data: any) {
    const { seasonSportId } = data;

    return await this.userService.findAllClubUsers({
      clubId: id,
      seasonSportId,
    });
  }

  @ApiOperation({ summary: 'Get club by id' })
  @ApiResponse({ status: HttpStatus.OK, type: Club })
  @ApiParam({
    name: 'id',
    description: 'The ID of the club',
    example: '1',
  })
  @Get(':id/courts')
  async getByIdCourtsPriority(@Param() { id }) {
    const club = await this.clubService.getClubWithVenuesAndCourts(id);
    if (!club) {
      throw new NotFoundException(`Club with id ${id} not found`);
    }
    return club;
  }

  @ApiOperation({ summary: 'Update club data' })
  @ApiResponse({ status: HttpStatus.OK, type: Number })
  @ApiParam({
    name: 'id',
    description: 'The ID of the club',
    example: '1',
  })
  @Put(':id')
  async update(
    @Param() { id },
    @Body() updateClubDto: UpdateClubDto,
  ): Promise<boolean> {
    return await this.clubService.update(id, updateClubDto);
  }

  @ApiOperation({ summary: 'Update club data' })
  @ApiResponse({ status: HttpStatus.OK, type: Number })
  @ApiParam({
    name: 'id',
    description: 'The ID of the club',
    example: '1',
  })
  @Post(':id/users')
  async addClubUser(
    @Param() { id },
    @Body() addUserDto: AddUserDto,
    @Req() req: Request,
  ) {
    const user = req.user as User;
    const { seasonSportId, email } = addUserDto;
    return await this.clubService.addClubUser(email, id, seasonSportId, user);
  }
}
