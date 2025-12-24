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
import { TournamentRegistrationTypesService } from './tournament-registration-types.service';
import { TournamentRegistrationType } from './tournament-registration-types.model';
import { CreateTournamentRegistrationTypeDto } from './input/create-tournament-registration-type.dto';
import { UpdateTournamentRegistrationTypeDto } from './input/update-tournament-registration-type.dto';
import { RolesGuard } from '../../auth/guards/can-activate.guard';
import { RolesEnum } from '../../../libs/enums/role.enum';
import { Roles } from '../../../libs/decorators/roles.decorator';

@ApiTags('Tournament Registration Types')
@ApiBearerAuth()
@Controller({
  version: '5',
  path: 'tournament-registration-types',
})
export class TournamentRegistrationTypesController {
  constructor(
    private readonly tournamentRegistrationTypeService: TournamentRegistrationTypesService,
  ) {}

  @ApiOperation({
    summary: 'Create tournament registration type',
  })
  @ApiResponse({ status: HttpStatus.CREATED, type: TournamentRegistrationType })
  @UseGuards(RolesGuard)
  @Roles(RolesEnum.SUPER_ADMIN)
  @Post()
  create(
    @Body()
    createTournamentRegistrationTypeDto: CreateTournamentRegistrationTypeDto,
  ) {
    return this.tournamentRegistrationTypeService.create(
      createTournamentRegistrationTypeDto,
    );
  }

  @ApiOperation({
    summary: 'Get all tournament registration types',
  })
  @ApiResponse({ status: HttpStatus.OK, type: [TournamentRegistrationType] })
  @Get()
  getAll(): Promise<TournamentRegistrationType[]> {
    return this.tournamentRegistrationTypeService.findAll();
  }

  @ApiOperation({
    summary: 'Delete tournament registration type',
  })
  @ApiResponse({ status: HttpStatus.OK })
  @ApiParam({
    name: 'id',
    description: 'The ID of the tournament registration type',
    example: '1',
  })
  @UseGuards(RolesGuard)
  @Roles(RolesEnum.SUPER_ADMIN)
  @Delete(':id')
  destroy(@Param('id') id: number) {
    return this.tournamentRegistrationTypeService.delete(id);
  }

  @ApiOperation({
    summary: 'Get tournament registration type by id',
  })
  @ApiResponse({ status: HttpStatus.OK, type: TournamentRegistrationType })
  @ApiParam({
    name: 'id',
    description: 'The ID of the tournament registration type',
    example: '1',
  })
  @Get(':id')
  async getById(@Param('id') id: number): Promise<TournamentRegistrationType> {
    const tournamentStructureType =
      await this.tournamentRegistrationTypeService.findOne({
        where: { id },
      });
    if (tournamentStructureType) {
      return tournamentStructureType;
    }
    throw new NotFoundException('Tournament registration type not found');
  }

  @ApiOperation({
    summary: 'Update tournament registration type data',
  })
  @ApiResponse({ status: HttpStatus.OK, type: Number })
  @ApiParam({
    name: 'id',
    description: 'The ID of the tournament registration type',
    example: '1',
  })
  @UseGuards(RolesGuard)
  @Roles(RolesEnum.SUPER_ADMIN)
  @Put(':id')
  async update(
    @Param('id') id: number,
    @Body()
    updateTournamentRegistrationTypeDto: UpdateTournamentRegistrationTypeDto,
  ): Promise<boolean> {
    return await this.tournamentRegistrationTypeService.update(
      id,
      updateTournamentRegistrationTypeDto,
    );
  }
}
