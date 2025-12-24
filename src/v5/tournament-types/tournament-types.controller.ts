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
import { TournamentTypesService } from './tournament-types.service';
import { UpdateTournamentTypeDto } from './dto/input/update-tournament-type.dto';
import { CreateTournamentTypeDto } from './dto/input/create-tournament-type.dto';
import { TournamentType } from './tournament-types.model';

@ApiTags('Tournament Types')
@ApiBearerAuth()
@Controller({
  version: '5',
  path: 'tournament-types',
})
export class TournamentTypesController {
  constructor(private readonly tournamentTypeService: TournamentTypesService) {}

  @ApiOperation({
    summary: 'Create tournament type',
  })
  @ApiResponse({ status: HttpStatus.CREATED, type: TournamentType })
  @UseGuards(RolesGuard)
  @Roles(RolesEnum.SUPER_ADMIN)
  @Post()
  create(
    @Body()
    createTournamentTypeDto: CreateTournamentTypeDto,
  ) {
    return this.tournamentTypeService.create(createTournamentTypeDto);
  }

  @ApiOperation({
    summary: 'Get all tournament types',
  })
  @ApiResponse({ status: HttpStatus.OK, type: [TournamentType] })
  @Get()
  getAll(): Promise<TournamentType[]> {
    return this.tournamentTypeService.findAll();
  }

  @ApiOperation({
    summary: 'Delete tournament type',
  })
  @ApiResponse({ status: HttpStatus.OK })
  @ApiParam({
    name: 'id',
    description: 'The ID of the tournament type',
    example: '1',
  })
  @UseGuards(RolesGuard)
  @Roles(RolesEnum.SUPER_ADMIN)
  @Delete(':id')
  destroy(@Param('id') id: number) {
    return this.tournamentTypeService.delete(id);
  }

  @ApiOperation({
    summary: 'Get tournament type by id',
  })
  @ApiResponse({ status: HttpStatus.OK, type: TournamentType })
  @ApiParam({
    name: 'id',
    description: 'The ID of the tournament type',
    example: '1',
  })
  @Get(':id')
  async getById(@Param('id') id: number): Promise<TournamentType> {
    const tournamentStructureType = await this.tournamentTypeService.findOne({
      where: { id },
    });
    if (tournamentStructureType) {
      return tournamentStructureType;
    }
    throw new NotFoundException('Tournament type not found');
  }

  @ApiOperation({
    summary: 'Update tournament type data',
  })
  @ApiResponse({ status: HttpStatus.OK, type: Number })
  @ApiParam({
    name: 'id',
    description: 'The ID of the tournament type',
    example: '1',
  })
  @UseGuards(RolesGuard)
  @Roles(RolesEnum.SUPER_ADMIN)
  @Put(':id')
  async update(
    @Param('id') id: number,
    @Body()
    updateTournamentTypeDto: UpdateTournamentTypeDto,
  ): Promise<boolean> {
    return await this.tournamentTypeService.update(id, updateTournamentTypeDto);
  }
}
