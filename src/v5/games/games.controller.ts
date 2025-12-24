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
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { Delete, Get, Put } from '@nestjs/common/decorators';
import { GamesService } from './games.service';
import { Game } from './games.model';
import { CreateGameDto } from './dto/input/create-game.dto';
import { UpdateGameDto } from './dto/input/update-game.dto';
import { Tournament } from '../tournaments/tournaments.model';
import { Venue } from '../venues/venues.model';
import { Court } from '../courts/courts.model';
import { Club } from '../clubs/clubs.model';
import { Team } from '../teams/teams.model';
import CheckGameDto from './dto/input/check-game.dto';
import SaveDateCourtForGame from './dto/input/save-date-court-for-game.dto';
import SetOrganizerClubDto from './dto/input/set-organizer-club.dto';
import { Conflict } from '../conflicts/conflicts.model';
import { Request } from 'express';
import { RolesEnum } from '../../../libs/enums/role.enum';
import { User } from '../users/users.model';
import { Suggestion } from '../suggestions/suggestions.model';
import { Message } from '../messages/messages.model';
import { Op } from 'sequelize';
import { UserRoles } from '../roles/user-roles.module';
import { MessageAttachment } from '../messages/message-attachments.module';
import { GameNote } from '../game-notes/game-notes.model';

@ApiBearerAuth()
@ApiTags('Games')
@Controller({
  version: '5',
  path: 'games',
})
export class GamesController {
  constructor(private readonly gamesService: GamesService) {}

  @ApiOperation({ summary: 'Create game' })
  @ApiResponse({ status: HttpStatus.CREATED, type: Game })
  @Post()
  async create(@Body() createGameDto: CreateGameDto) {
    return await this.gamesService.create(createGameDto);
  }

  @ApiOperation({
    summary: 'Get all games',
  })
  @ApiResponse({ status: HttpStatus.OK, type: [Game] })
  @Get()
  async getGames(
    @Query() queryParams: any,
    @Req() req: Request,
  ): Promise<{ rows: Game[]; count: number }> {
    return await this.gamesService.getGames(queryParams, req.user as User);
  }

  @ApiOperation({
    summary: 'Get all games count',
  })
  @ApiResponse({ status: HttpStatus.OK, type: Number })
  @Get('counts')
  async getGamesCount(@Query() queryParams: any): Promise<number> {
    return await this.gamesService.getGamesCount(queryParams);
  }

  @ApiOperation({
    summary: 'Retrieve games with associated references',
  })
  @ApiResponse({ status: HttpStatus.OK, type: Game })
  @Get('game-refs')
  async getGamesWithRefs(@Query() queryParams: any) {
    return await this.gamesService.getGamesWithRefs(queryParams);
  }

  @ApiOperation({
    summary: 'Create all tournament games',
  })
  @ApiResponse({ status: HttpStatus.OK, type: [Game] })
  @Post('tournaments/:tournamentId')
  async createAllTournamentGames(
    @Param('tournamentId') id: number,
    @Query() queryParams: any,
  ) {
    return await this.gamesService.createAllTournamentGames(
      id,
      queryParams.seasonSportId,
    );
  }

  @ApiOperation({
    summary: 'Delete all tournament games',
  })
  @ApiResponse({ status: HttpStatus.OK, type: [Game] })
  @Delete('tournaments/:tournamentId')
  async deleteTournamentGames(@Param('tournamentId') id: number) {
    return await this.gamesService.deleteTournamentGames(id);
  }

  @ApiOperation({ summary: 'Delete game' })
  @ApiResponse({ status: HttpStatus.OK })
  @ApiParam({
    name: 'id',
    description: 'The ID of the game',
    example: '1',
  })
  @Delete(':id')
  destroy(@Param('id') id: number, @Req() req: Request) {
    return this.gamesService.deleteGame(id, req.user as User);
  }

  @ApiOperation({ summary: 'Get moved games' })
  @ApiResponse({ status: HttpStatus.OK, type: Game })
  @ApiParam({
    name: 'id',
    description: 'The ID of the game',
    example: '1',
  })
  @Get('moved')
  async getMovedGames(
    @Query() queryParams: any,
  ): Promise<{ rows: Game[]; count: number }> {
    return this.gamesService.movedGames(queryParams);
  }

  @ApiOperation({ summary: 'Get cancelled games' })
  @ApiResponse({ status: HttpStatus.OK, type: Game })
  @ApiParam({
    name: 'id',
    description: 'The ID of the game',
    example: '1',
  })
  @Get('cancelled')
  async getCancelledGames(
    @Query() queryParams: any,
  ): Promise<{ rows: Game[]; count: number }> {
    return this.gamesService.cancelledGames(queryParams);
  }

  @ApiOperation({ summary: 'Get game by id' })
  @ApiResponse({ status: HttpStatus.OK, type: Game })
  @ApiParam({
    name: 'id',
    description: 'The ID of the game',
    example: '1',
  })
  @Get(':id')
  async getById(@Param() { id }, @Req() req: Request): Promise<Game> {
    const game = await this.gamesService.findOne({
      where: { id: id },
      include: [
        Tournament,
        {
          model: Team,
          as: 'homeTeam',
          include: [Club],
        },
        Game.associations.guestTeam,
        {
          model: Court,
          include: [Venue],
        },
        {
          model: Suggestion,
          where: { acceptedBy: null },
          required: false,
          include: [
            Suggestion.associations.requestedByUser,
            {
              model: Court,
              include: [Venue],
            },
          ],
        },
        {
          model: Message,
          where: { typeId: { [Op.in]: [5, 7, 12, 13] } },
          required: false,
          include: [
            {
              model: User,
              include: [UserRoles],
            },
            MessageAttachment,
          ],
        },
        GameNote,
        Club,
      ],
    });

    if (!game) {
      throw new NotFoundException(`Game with id ${id} not found`);
    }

    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-expect-error
    const roles = await req.user.roles;
    const gameData = game.get({ plain: true });

    if (
      roles.find((role) =>
        [RolesEnum.SUPER_ADMIN, RolesEnum.ASSOCIATION_ADMIN].includes(
          role.description,
        ),
      )
    ) {
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-expect-error
      gameData.conflict = await game.getConflict({
        where: { ignoreAssociations: false },
      });
    } else {
      const clubRoles = roles.filter((role) =>
        [
          RolesEnum.CLUB_MANAGER,
          RolesEnum.HEAD_COACH,
          RolesEnum.ASSISTANT_COACH,
          RolesEnum.TEAM_MANAGER,
        ].includes(role.description),
      );

      const homeTeamRole = clubRoles.find(
        (role) =>
          role.UserRoles.clubId === game.homeTeam.clubId ||
          role.UserRoles.teamId === game.homeTeam.id,
      );

      if (homeTeamRole) {
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-expect-error
        gameData.conflict = await game.getConflict({
          where: { ignoreHome: false },
        });
      } else if (
        clubRoles.find(
          (role) =>
            role.UserRoles.clubId === game.guestTeam.clubId ||
            role.UserRoles.teamId === game.guestTeam.id,
        )
      ) {
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-expect-error
        gameData.conflict = await game.getConflict({
          where: { ignoreAway: false },
        });
      }
    }

    return gameData;
  }

  @ApiOperation({ summary: 'Update game teams home/away data' })
  @ApiResponse({ status: HttpStatus.OK, type: Game })
  @ApiParam({
    name: 'id',
    description: 'The ID of the game',
    example: '1',
  })
  @Put(':id/home-away')
  async changeHomeAway(@Param() { id }, @Req() req: Request): Promise<Game> {
    return await this.gamesService.changeHomeAway(id, req.user as User);
  }

  @ApiOperation({ summary: 'Update game data' })
  @ApiResponse({ status: HttpStatus.OK, type: Number })
  @ApiParam({
    name: 'id',
    description: 'The ID of the game',
    example: '1',
  })
  @Put(':id')
  async update(
    @Param() { id },
    @Body() updateGameDto: UpdateGameDto,
  ): Promise<boolean> {
    return await this.gamesService.update(id, updateGameDto);
  }

  @ApiOperation({ summary: 'Check game' })
  @ApiResponse({ status: HttpStatus.OK, type: Number })
  @ApiParam({
    name: 'id',
    description: 'The ID of the game',
    example: '1',
  })
  @Post(':id/check')
  async checkGame(@Param() { id }, @Body() checkGameDto: CheckGameDto) {
    return await this.gamesService.checkGame(id, checkGameDto);
  }

  @ApiOperation({ summary: 'Get courts for game' })
  @ApiResponse({ status: HttpStatus.OK })
  @ApiParam({
    name: 'id',
    description: 'The ID of the game',
    example: '1',
  })
  @Get(':id/courts')
  async getCourtsForGame(@Param() { id }) {
    return await this.gamesService.getCourts(id);
  }

  @ApiOperation({ summary: 'Save date, time and court for game' })
  @ApiResponse({ status: HttpStatus.OK, type: Number })
  @ApiParam({
    name: 'id',
    description: 'The ID of the game',
    example: '1',
  })
  @Put(':id/time-court')
  async saveTimeAndCourt(
    @Param() { id },
    @Body() saveDateAndCourtDto: SaveDateCourtForGame,
    @Req() req: Request,
  ) {
    return await this.gamesService.saveDateTimeAndCourt(
      id,
      saveDateAndCourtDto,
      req.user as User,
    );
  }

  @ApiOperation({ summary: 'Save date, time and court for game' })
  @ApiResponse({ status: HttpStatus.OK, type: Number })
  @ApiParam({
    name: 'id',
    description: 'The ID of the game',
    example: '1',
  })
  @Put(':id/organizer-club')
  async setOrganizerClub(
    @Param() { id },
    @Body() setOrganizerClubDto: SetOrganizerClubDto,
    @Req() req: Request,
  ) {
    return await this.gamesService.setOrganizerClub(
      id,
      setOrganizerClubDto,
      req.user as User,
    );
  }

  @ApiOperation({
    summary: 'Check for game conflict',
  })
  @ApiResponse({ status: HttpStatus.OK, type: Conflict })
  @ApiParam({
    name: 'id',
    description: 'The ID of the game',
    example: '1',
  })
  @Get(':gameId/check-conflicts')
  async checkForGameConflict(@Param('gameId') id: number) {
    return await this.gamesService.checkForConflicts(id);
  }

  @ApiOperation({
    summary: 'Postpone the match',
  })
  @ApiResponse({ status: HttpStatus.OK, type: Conflict })
  @ApiParam({
    name: 'id',
    description: 'The ID of the game',
    example: '1',
  })
  @Post(':gameId/postpone')
  async postponeMatch(
    @Param('gameId') id: number,
    @Body() { message },
    @Req() req: Request,
  ) {
    return await this.gamesService.postponeMatch(id, req.user as User, message);
  }
}
