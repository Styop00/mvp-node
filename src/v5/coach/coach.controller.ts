import { Tournament } from './../tournaments/tournaments.model';
import {
  Body,
  Controller,
  Delete,
  Get,
  HttpStatus,
  Param,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { Coach } from './coach.model';
import { CoachService } from './coach.service';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { CreateCoachDto } from './dto/create-coach.dto';
import { Person } from '../person/person.model';
import { User } from '../users/users.model';
import { UserRoles } from '../roles/user-roles.module';
import { Team } from '../teams/teams.model';
import { TournamentGroup } from '../tournament-group/tournament-group.model';
import { Club } from '../clubs/clubs.model';
import { CoachEducation } from './coach-education/coach-education.model';
import { CoachLicense } from './coach-license/coach-license.model';
import { Role } from '../roles/roles.model';
import { CoachEducationLicenseType } from './coach-education-license-type.model';
import { CoachHistory } from './coach-history/coach-history.model';
import { CoachInfoDto } from './dto/coach-info.dto';

@ApiTags('Coaches')
@Controller({
  version: '5',
  path: 'coaches',
})
export class CoachController {
  constructor(private readonly coachService: CoachService) {}

  @ApiOperation({ summary: 'Create Coach' })
  @ApiResponse({ status: HttpStatus.CREATED, type: Coach })
  @ApiBearerAuth()
  @Post()
  async create(@Body() createCoachDto: CreateCoachDto): Promise<Coach> {
    return await this.coachService.create(createCoachDto);
  }

  @ApiOperation({ summary: 'Get all Coaches' })
  @ApiResponse({ status: HttpStatus.OK, type: [Coach] })
  @Get()
  async getAllCoaches(@Query() queryParams: any) {
    return this.coachService.findAllCoachesByFiltersOrWithout(queryParams);
  }

  @ApiOperation({ summary: 'Create Coach' })
  @ApiResponse({ status: HttpStatus.CREATED, type: Coach })
  @ApiBearerAuth()
  @Post('create-coach')
  async createCoach(
    @Body()
    createCoachByNameEmailDto: {
      name: string;
      email: string;
      seasonSportId: number;
    },
  ) {
    return await this.coachService.createCoach(createCoachByNameEmailDto);
  }

  @ApiOperation({ summary: 'Update a coach info' })
  @ApiResponse({ status: HttpStatus.CREATED, type: Coach })
  @ApiBearerAuth()
  @Put('coachinfo')
  async coachInfo(
    @Body()
    coachInfoDto: CoachInfoDto,
  ) {
    return await this.coachService.coachInfo(coachInfoDto);
  }

  @ApiOperation({ summary: 'Find a coach record' })
  @ApiResponse({ status: HttpStatus.OK })
  @ApiParam({
    name: 'id',
    description: 'The ID of the coach education record',
    example: '1',
  })
  @Get(':id')
  getById(@Param('id') id: number) {
    return this.coachService.findOne({
      where: { id },
      include: [
        {
          model: Person,
          include: [
            {
              model: User,
              include: [
                {
                  model: UserRoles,
                  include: [
                    {
                      model: Team,
                      include: [TournamentGroup, Tournament, Club],
                      where: { deleted: false },
                    },
                    Club,
                    Role,
                  ],
                },
              ],
            },
          ],
        },
        { model: CoachLicense, where: { deleted: false }, required: false },
        {
          model: CoachHistory,
          include: [{ model: Team, where: { deleted: false } }],
        },
        {
          model: CoachEducation,
          where: { deleted: false },
          required: false,
          include: [CoachEducationLicenseType],
        },
      ],
    });
  }

  @ApiOperation({ summary: 'Delete a coach record' })
  @ApiResponse({ status: HttpStatus.OK })
  @ApiParam({
    name: 'id',
    description: 'The ID of the coach education record',
    example: '1',
  })
  @Delete(':id')
  destroy(@Param('id') id: number) {
    return this.coachService.delete(id);
  }
}
