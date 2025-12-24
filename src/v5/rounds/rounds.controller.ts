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
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { RoundsService } from './rounds.service';
import { Round } from './rounds.model';
import { CreateRoundDto } from './dto/input/create-round.dto';
import { UpdateRoundDto } from './dto/input/update-round.dto';
import RecreateRoundDto from './dto/input/recreate-round.dto';
import { Op } from 'sequelize';

@ApiTags('Rounds')
@ApiBearerAuth()
@Controller({
  version: '5',
  path: 'rounds',
})
export class RoundsController {
  constructor(private readonly roundsService: RoundsService) {}

  @ApiOperation({
    summary: 'Create rounds by tournament id',
  })
  @ApiResponse({ status: HttpStatus.CREATED, type: Array<Round> })
  @Post()
  createMany(
    @Body()
    createRoundDto: CreateRoundDto,
  ) {
    return this.roundsService.createMany(createRoundDto);
  }

  @ApiOperation({
    summary: 'Update rounds',
  })
  @ApiResponse({ status: HttpStatus.CREATED, type: Array<Round> })
  @Put('attach-to-tournament')
  updateMany(
    @Body()
    data: Array<UpdateRoundDto>,
  ) {
    return this.roundsService.updateMany(data);
  }

  @ApiOperation({
    summary: 'Recreate rounds',
  })
  @ApiResponse({ status: HttpStatus.CREATED, type: Array<Round> })
  @Post('recreate')
  async recreate(
    @Body()
    data: Array<RecreateRoundDto>,
  ) {
    return await this.roundsService.recreate(data);
  }

  @ApiOperation({
    summary: 'Get all rounds',
  })
  @ApiResponse({ status: HttpStatus.OK, type: [Round] })
  @Get()
  getAll(): Promise<Round[]> {
    return this.roundsService.findAll();
  }

  @ApiOperation({
    summary: 'Delete generated rounds by tournament id',
  })
  @ApiResponse({ status: HttpStatus.OK })
  @ApiQuery({
    name: 'tournamentId',
    description: 'The ID of the tournament',
    example: 1,
  })
  @Delete('delete-generated')
  async deleteGeneratedRounds(@Query('tournamentId') tournamentId: number) {
    return await this.roundsService.destroyByCondition({
      where: { tournamentId: tournamentId },
    });
  }

  @ApiOperation({
    summary: 'Delete generated rounds by ids',
  })
  @ApiResponse({ status: HttpStatus.OK })
  @ApiQuery({
    name: 'rounds',
    description: 'The IDs of the rounds',
    example: [1, 2, 3],
  })
  @Delete('delete-rounds')
  async deleteGeneratedRoundsByIds(@Query('rounds') rounds: any) {
    return await this.roundsService.destroyByCondition({
      where: { id: { [Op.in]: rounds } },
    });
  }

  @ApiOperation({
    summary: 'Delete round',
  })
  @ApiResponse({ status: HttpStatus.OK })
  @ApiParam({
    name: 'id',
    description: 'The ID of the round',
    example: '1',
  })
  @Delete(':id')
  destroy(@Param('id') id: number) {
    return this.roundsService.delete(id);
  }

  @ApiOperation({
    summary: 'Get round by id',
  })
  @ApiResponse({ status: HttpStatus.OK, type: Round })
  @ApiParam({
    name: 'id',
    description: 'The ID of the round',
    example: '1',
  })
  @Get(':id')
  async getById(@Param('id') id: number): Promise<Round> {
    const round = await this.roundsService.findOne({
      where: { id },
    });
    if (round) {
      return round;
    }
    throw new NotFoundException('Round not found');
  }

  @ApiOperation({
    summary: 'Update round data',
  })
  @ApiResponse({ status: HttpStatus.OK, type: Number })
  @ApiParam({
    name: 'id',
    description: 'The ID of the round',
    example: '1',
  })
  @Put(':id')
  async update(
    @Param('id') id: number,
    @Body()
    updateRoundDto: UpdateRoundDto,
  ): Promise<boolean> {
    return await this.roundsService.update(id, updateRoundDto);
  }
}
