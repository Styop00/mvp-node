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
import { TournamentStructuresService } from './tournament-structures.service';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { TournamentStructure } from './tournament-structures.model';
import { CreateTournamentStructureDto } from './input/create-tournament-structure.dto';
import { UpdateTournamentStructureDto } from './input/update-tournament-structure.dto';
import { RolesGuard } from '../../auth/guards/can-activate.guard';
import { Roles } from '../../../libs/decorators/roles.decorator';
import { RolesEnum } from '../../../libs/enums/role.enum';

@ApiTags('Tournament Structures')
@ApiBearerAuth()
@Controller({
  version: '5',
  path: 'tournament-structures',
})
export class TournamentStructuresController {
  constructor(
    private readonly tournamentStructureService: TournamentStructuresService,
  ) {}

  @ApiOperation({
    summary: 'Create tournament structure type',
  })
  @ApiResponse({ status: HttpStatus.CREATED, type: TournamentStructure })
  @UseGuards(RolesGuard)
  @Roles(RolesEnum.SUPER_ADMIN)
  @Post()
  create(@Body() createTournamentStructureDto: CreateTournamentStructureDto) {
    return this.tournamentStructureService.create(createTournamentStructureDto);
  }

  @ApiOperation({
    summary: 'Get all tournament structure types',
  })
  @ApiResponse({ status: HttpStatus.OK, type: [TournamentStructure] })
  @Get()
  getAll(): Promise<TournamentStructure[]> {
    return this.tournamentStructureService.findAll();
  }

  @ApiOperation({
    summary: 'Delete tournament structure type',
  })
  @ApiResponse({ status: HttpStatus.OK })
  @ApiParam({
    name: 'id',
    description: 'The ID of the tournament structure type',
    example: '1',
  })
  @UseGuards(RolesGuard)
  @Roles(RolesEnum.SUPER_ADMIN)
  @Delete(':id')
  destroy(@Param('id') id: number) {
    return this.tournamentStructureService.delete(id);
  }

  @ApiOperation({
    summary: 'Get tournament structure type by id',
  })
  @ApiResponse({ status: HttpStatus.OK, type: TournamentStructure })
  @ApiParam({
    name: 'id',
    description: 'The ID of the tournament structure type',
    example: '1',
  })
  @Get(':id')
  async getById(@Param('id') id: number): Promise<TournamentStructure> {
    const tournamentStructureType =
      await this.tournamentStructureService.findOne({
        where: { id },
      });
    if (tournamentStructureType) {
      return tournamentStructureType;
    }
    throw new NotFoundException('Tournament structure type not found');
  }

  @ApiOperation({
    summary: 'Update tournament structure type data',
  })
  @ApiResponse({ status: HttpStatus.OK, type: Number })
  @ApiParam({
    name: 'id',
    description: 'The ID of the tournament structure type',
    example: '1',
  })
  @UseGuards(RolesGuard)
  @Roles(RolesEnum.SUPER_ADMIN)
  @Put(':id')
  async update(
    @Param('id') id: number,
    @Body() updateTournamentStructureDto: UpdateTournamentStructureDto,
  ): Promise<boolean> {
    return await this.tournamentStructureService.update(
      id,
      updateTournamentStructureDto,
    );
  }
}
