import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  HttpStatus,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { SeasonSportService } from './season-sport.service';
import { CreateSeasonSportDto } from './dto/input/create-season-sport.dto';
import { UpdateSeasonSportDto } from './dto/input/update-season-sport.dto';
import { SeasonSport } from './season-sport.model';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

@ApiTags('Season-Sport')
@ApiBearerAuth()
@Controller({
  version: '5',
  path: 'season-sport',
})
export class SeasonSportController {
  constructor(private readonly seasonSportService: SeasonSportService) {}

  @ApiOperation({
    summary: 'Create a new season-sport',
  })
  @ApiResponse({ status: HttpStatus.CREATED, type: SeasonSport })
  @Post()
  async create(
    @Body() createSeasonSportDto: CreateSeasonSportDto,
  ): Promise<SeasonSport> {
    try {
      return await this.seasonSportService.create(createSeasonSportDto);
    } catch (error) {
      throw new BadRequestException(error.message);
    }
  }

  @ApiOperation({
    summary: 'Get all season-sports',
  })
  @ApiResponse({ status: HttpStatus.OK, type: [SeasonSport] })
  @Get()
  async findAll(): Promise<SeasonSport[]> {
    return this.seasonSportService.findAll();
  }

  @ApiOperation({
    summary: 'Get a season-sport by ID',
  })
  @ApiResponse({ status: HttpStatus.OK, type: SeasonSport })
  @ApiParam({
    name: 'id',
    description: 'The ID of the season-sport',
    example: '1',
  })
  @Get(':id')
  async getById(@Param('id') id: number): Promise<SeasonSport> {
    const seasonSport = await this.seasonSportService.findOne({
      where: { id },
    });
    if (seasonSport) {
      return seasonSport;
    }
    throw new NotFoundException('Season-sport not found');
  }

  @ApiOperation({
    summary: 'Update a season-sport',
  })
  @ApiResponse({ status: HttpStatus.OK, type: SeasonSport })
  @ApiParam({
    name: 'id',
    description: 'The ID of the season-sport',
    example: '1',
  })
  @Put(':id')
  async update(
    @Param('id') id: number,
    @Body() updateSeasonSportDto: UpdateSeasonSportDto,
  ): Promise<boolean> {
    return await this.seasonSportService.update(id, updateSeasonSportDto);
  }

  @ApiOperation({
    summary: 'Delete a season-sport',
  })
  @ApiResponse({ status: HttpStatus.OK })
  @ApiParam({
    name: 'id',
    description: 'The ID of the season-sport',
    example: '1',
  })
  @Delete(':id')
  async remove(@Param('id') id: number) {
    const deleted = await this.seasonSportService.delete(id);
    if (!deleted) {
      throw new NotFoundException('Season-sport not found');
    }
    return deleted;
  }
}
