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
import { TournamentConfigsService } from './tournament-configs.service';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { CreateTournamentConfigDto } from './dto/input/create-tournament-config.input.dto';
import { TournamentConfig } from './tournament-configs.model';
import { UpdateTournamentConfigDto } from './dto/input/update-tournament-config.input.dto';

@ApiTags('Tournament Configs')
@ApiBearerAuth()
@Controller({
  version: '5',
  path: 'tournament-configs',
})
export class TournamentConfigsController {
  constructor(
    private readonly tournamentConfigsService: TournamentConfigsService,
  ) {}

  @ApiOperation({
    summary: 'Create tournament config',
  })
  @ApiResponse({ status: HttpStatus.CREATED, type: TournamentConfig })
  @Post()
  create(@Body() createTournamentConfigDto: CreateTournamentConfigDto) {
    return this.tournamentConfigsService.create(createTournamentConfigDto);
  }

  @ApiOperation({
    summary: 'Get all tournament configs',
  })
  @ApiResponse({ status: HttpStatus.OK, type: [TournamentConfig] })
  @Get()
  getAll(
    @Query() queryParams: any,
  ): Promise<{ rows: TournamentConfig[]; count: number }> {
    const { orderBy, orderDirection, page, limit, ...query } = queryParams;

    return this.tournamentConfigsService.findAndCountAll({
      where: query ?? {},
      order: [[orderBy ?? 'id', orderDirection ?? 'ASC']],
      limit: limit ?? 20,
      offset: ((page ?? 1) - 1) * (limit ?? 20),
    });
  }

  @ApiOperation({
    summary: 'Get all tournament config names',
  })
  @ApiResponse({ status: HttpStatus.OK, type: [TournamentConfig] })
  @Get('/names')
  getNames(@Query() queryParams: any): Promise<TournamentConfig[]> {
    const { ...query } = queryParams;

    return this.tournamentConfigsService.findAll({
      where: query ?? {},
      attributes: ['id', 'name'],
    });
  }

  @ApiOperation({
    summary: 'Delete tournament config',
  })
  @ApiResponse({ status: HttpStatus.OK })
  @ApiParam({
    name: 'id',
    description: 'The ID of the tournament config',
    example: '1',
  })
  @Delete(':id')
  destroy(@Param('id') id: number) {
    return this.tournamentConfigsService.delete(id);
  }

  @ApiOperation({
    summary: 'Get tournament config by id',
  })
  @ApiResponse({ status: HttpStatus.OK, type: TournamentConfig })
  @ApiParam({
    name: 'id',
    description: 'The ID of the tournament config',
    example: '1',
  })
  @Get(':id')
  async getById(@Param('id') id: number): Promise<object> {
    const tournament = await this.tournamentConfigsService.findOne({
      where: { id },
    });
    if (tournament) {
      return tournament;
    }
    throw new NotFoundException('Tournament config not found');
  }

  @ApiOperation({
    summary: 'Update tournament config data',
  })
  @ApiResponse({ status: HttpStatus.OK, type: Number })
  @ApiParam({
    name: 'id',
    description: 'The ID of the tournament config',
    example: '1',
  })
  @Put(':id')
  async update(
    @Param('id') id: number,
    @Body() updateTournamentConfigDto: UpdateTournamentConfigDto,
  ): Promise<boolean> {
    return await this.tournamentConfigsService.update(
      id,
      updateTournamentConfigDto,
    );
  }
}
