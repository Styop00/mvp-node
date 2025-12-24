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
  Req,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { LeaguesService } from './leagues.service';
import { League } from './leagues.model';
import { CreateLeagueDto } from './dto/input/create-leagues.dto';
import { UpdateLeaguesDto } from './dto/input/update-leagues.dto';
import { Organizer } from '../organizers/organizers.model';
import { Club } from '../clubs/clubs.model';
import { Request } from 'express';
import { User } from '../users/users.model';
import { RolesEnum } from '../../../libs/enums/role.enum';
import { Op } from 'sequelize';

@ApiTags('Leagues')
@ApiBearerAuth()
@Controller({
  version: '5',
  path: 'leagues',
})
export class LeaguesController {
  constructor(private readonly leaguesService: LeaguesService) {}

  @ApiOperation({
    summary: 'Create leagues',
  })
  @ApiResponse({ status: HttpStatus.CREATED, type: League })
  @Post()
  create(@Body() createLeagueDto: CreateLeagueDto) {
    return this.leaguesService.create(createLeagueDto);
  }

  @ApiOperation({
    summary: 'Get all leagues',
  })
  @ApiResponse({ status: HttpStatus.OK, type: [League] })
  @Get()
  getAll(@Query() queryParams: any, @Req() req: Request): Promise<League[]> {
    const { orderBy, orderDirection, ...query } = queryParams;
    const conditions: any = {
      [Op.and]: [],
      ...query,
    };
    const user = req.user as User;
    const isSuperAdmin = user.roles.find(
      (role) => role.description === RolesEnum.SUPER_ADMIN,
    );
    if (!isSuperAdmin) {
      const isAssociationAdmin = user.roles.find(
        (role) => role.description === RolesEnum.ASSOCIATION_ADMIN,
      );
      if (isAssociationAdmin) {
        conditions[Op.and].push({ isActive: true });
      } else {
        const clubIds = user.userRoles
          .filter((userRole) => userRole.clubId)
          .map((userRole) => userRole.clubId);
        conditions[Op.and].push({
          [Op.or]: {
            isActive: true,
            clubId: { [Op.in]: clubIds },
          },
        });
      }
    }

    return this.leaguesService.findAll({
      where: conditions,
      include: [Organizer, Club],
      order: [[orderBy ?? 'id', orderDirection ?? 'ASC']],
    });
  }

  @ApiOperation({
    summary: 'Delete league',
  })
  @ApiResponse({ status: HttpStatus.OK })
  @ApiParam({
    name: 'id',
    description: 'The ID of the league',
    example: '1',
  })
  @Delete(':id')
  destroy(@Param('id') id: number) {
    return this.leaguesService.delete(id);
  }

  @ApiOperation({
    summary: 'Get league by id',
  })
  @ApiResponse({ status: HttpStatus.OK, type: League })
  @ApiParam({
    name: 'id',
    description: 'The ID of the league',
    example: '1',
  })
  @Get(':id')
  async getById(@Param('id') id: number): Promise<League> {
    const league = await this.leaguesService.findOne({ where: { id } });
    if (league) {
      return league;
    }
    throw new NotFoundException('League not found');
  }

  @ApiOperation({
    summary: 'Update league data',
  })
  @ApiResponse({ status: HttpStatus.OK, type: Number })
  @ApiParam({
    name: 'id',
    description: 'The ID of the league',
    example: '1',
  })
  @Put(':id')
  async update(
    @Param('id') id: number,
    @Body() updateLeagueDto: UpdateLeaguesDto,
  ): Promise<boolean> {
    return await this.leaguesService.update(id, updateLeagueDto);
  }
}
