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
import { TournamentProgramsService } from './tournament-programs.service';
import { TournamentProgram } from './tournament-programs.model';
import { CreateTournamentProgramDto } from './dto/input/create-tournament-program.dto';
import { UpdateTournamentProgramDto } from './dto/input/update-tournament-program.dto';

@ApiTags('Tournament Programs')
@ApiBearerAuth()
@Controller({
  version: '5',
  path: 'tournament-programs',
})
export class TournamentProgramsController {
  constructor(
    private readonly tournamentProgramService: TournamentProgramsService,
  ) {}

  @ApiOperation({
    summary: 'Create tournament program',
  })
  @ApiResponse({ status: HttpStatus.CREATED, type: TournamentProgram })
  @UseGuards(RolesGuard)
  @Roles(RolesEnum.SUPER_ADMIN)
  @Post()
  create(
    @Body()
    createTournamentProgramDto: CreateTournamentProgramDto,
  ) {
    return this.tournamentProgramService.create(createTournamentProgramDto);
  }

  @ApiOperation({
    summary: 'Get all tournament programs',
  })
  @ApiResponse({ status: HttpStatus.OK, type: [TournamentProgram] })
  @Get()
  getAll(): Promise<TournamentProgram[]> {
    return this.tournamentProgramService.findAll({ order: [['name', 'ASC']] });
  }

  @ApiOperation({
    summary: 'Delete tournament program',
  })
  @ApiResponse({ status: HttpStatus.OK })
  @ApiParam({
    name: 'id',
    description: 'The ID of the tournament program',
    example: '1',
  })
  @UseGuards(RolesGuard)
  @Roles(RolesEnum.SUPER_ADMIN)
  @Delete(':id')
  destroy(@Param('id') id: number) {
    return this.tournamentProgramService.delete(id);
  }

  @ApiOperation({
    summary: 'Get tournament program by id',
  })
  @ApiResponse({ status: HttpStatus.OK, type: TournamentProgram })
  @ApiParam({
    name: 'id',
    description: 'The ID of the tournament program',
    example: '1',
  })
  @Get(':id')
  async getById(@Param('id') id: number): Promise<TournamentProgram> {
    const tournamentProgram = await this.tournamentProgramService.findOne({
      where: { id },
    });
    if (tournamentProgram) {
      return tournamentProgram;
    }
    throw new NotFoundException('Tournament program not found');
  }

  @ApiOperation({
    summary: 'Update tournament program data',
  })
  @ApiResponse({ status: HttpStatus.OK, type: Number })
  @ApiParam({
    name: 'id',
    description: 'The ID of the tournament program',
    example: '1',
  })
  @UseGuards(RolesGuard)
  @Roles(RolesEnum.SUPER_ADMIN)
  @Put(':id')
  async update(
    @Param('id') id: number,
    @Body()
    updateTournamentProgramDto: UpdateTournamentProgramDto,
  ): Promise<boolean> {
    return await this.tournamentProgramService.update(
      id,
      updateTournamentProgramDto,
    );
  }
}
