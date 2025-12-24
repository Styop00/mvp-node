import {
  Body,
  Controller,
  Delete,
  Get,
  Post,
  Put,
  Param,
  HttpStatus,
  NotFoundException,
} from '@nestjs/common';
import { CreateSeasonDto } from './dto/input/create-season.dto';
import { SeasonsService } from './seasons.service';
import { Season } from './seasons.model';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { UpdateSeasonDto } from './dto/input/update-season.dto';

@ApiTags('Seasons')
@ApiBearerAuth()
@Controller({
  version: '5',
  path: 'seasons',
})
export class SeasonsController {
  constructor(private readonly seasonsService: SeasonsService) {}

  @ApiOperation({
    summary: 'Create season',
  })
  @ApiResponse({ status: HttpStatus.CREATED, type: Season })
  @Post()
  create(@Body() createSeasonDto: CreateSeasonDto) {
    return this.seasonsService.create(createSeasonDto);
  }

  @ApiOperation({
    summary: 'Get all seasons',
  })
  @ApiResponse({ status: HttpStatus.OK, type: [Season] })
  @Get()
  getAll(): Promise<Season[]> {
    return this.seasonsService.findAll();
  }

  @ApiOperation({
    summary: 'Delete season',
  })
  @ApiResponse({ status: HttpStatus.OK })
  @ApiParam({
    name: 'id',
    description: 'The ID of the season',
    example: '1',
  })
  @Delete(':id')
  destroy(@Param('id') id: number) {
    return this.seasonsService.delete(id);
  }

  @ApiOperation({
    summary: 'Get season by id',
  })
  @ApiResponse({ status: HttpStatus.OK, type: Season })
  @ApiParam({
    name: 'id',
    description: 'The ID of the season',
    example: '1',
  })
  @Get(':id')
  async getById(@Param('id') id: number): Promise<object> {
    const season = await this.seasonsService.findOne({ where: { id } });
    if (season) {
      return season;
    }
    throw new NotFoundException('Season not found');
  }

  @ApiOperation({
    summary: 'Update season data',
  })
  @ApiResponse({ status: HttpStatus.OK, type: Number })
  @ApiParam({
    name: 'id',
    description: 'The ID of the season',
    example: '1',
  })
  @Put(':id')
  async update(
    @Param('id') id: number,
    @Body() updateSeasonDto: UpdateSeasonDto,
  ): Promise<boolean> {
    return await this.seasonsService.update(id, updateSeasonDto);
  }
}
