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
  Query,
  DefaultValuePipe,
} from '@nestjs/common';
import { SportsService } from './sports.service';
import { CreateSportDto } from './dto/input/create-sport.dto';
import { UpdateSportDto } from './dto/input/update-sport.dto';
import { Sport } from './sports.model';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

@ApiTags('Sports')
@ApiBearerAuth()
@Controller({
  version: '5',
  path: 'sports',
})
export class SportsController {
  constructor(private readonly sportsService: SportsService) {}

  @ApiOperation({
    summary: 'Create a new sport',
  })
  @ApiResponse({ status: HttpStatus.CREATED, type: Sport })
  @Post()
  async create(@Body() createSportDto: CreateSportDto) {
    try {
      return await this.sportsService.create(createSportDto);
    } catch (error) {
      throw new BadRequestException(error.message);
    }
  }

  @ApiOperation({
    summary: 'Get all sports',
  })
  @ApiResponse({ status: HttpStatus.OK, type: [Sport] })
  @Get()
  async getSports(
    @Query('orderBy', new DefaultValuePipe('id')) orderBy?: string,
    @Query('orderDirection', new DefaultValuePipe('asc'))
    orderDirection?: 'asc' | 'desc',
  ) {
    return this.sportsService.findAll(orderBy, orderDirection);
  }

  @ApiOperation({
    summary: 'Get a sport by ID',
  })
  @ApiResponse({ status: HttpStatus.OK, type: Sport })
  @ApiParam({
    name: 'id',
    description: 'The ID of the sport',
    example: '1',
  })
  @Get(':id')
  async getById(@Param('id') id: number): Promise<object> {
    const sport = await this.sportsService.findOne({ where: { id } });
    if (sport) {
      return sport;
    }
    throw new NotFoundException('Sport not found');
  }

  @ApiOperation({
    summary: 'Update a sport',
  })
  @ApiResponse({ status: HttpStatus.OK, type: Sport })
  @ApiParam({
    name: 'id',
    description: 'The ID of the sport',
    example: '1',
  })
  @Put(':id')
  async update(
    @Param('id') id: number,
    @Body() updateSportDto: UpdateSportDto,
  ): Promise<boolean> {
    try {
      const updatedSport = await this.sportsService.update(id, updateSportDto);
      if (!updatedSport) {
        throw new NotFoundException('Sport not found');
      }
      return updatedSport;
    } catch (error) {
      throw new BadRequestException(error.message);
    }
  }

  @ApiOperation({
    summary: 'Delete a sport',
  })
  @ApiResponse({ status: HttpStatus.OK })
  @ApiParam({
    name: 'id',
    description: 'The ID of the sport',
    example: '1',
  })
  @Delete(':id')
  async remove(@Param('id') id: number) {
    const deleted = await this.sportsService.delete(id);
    if (!deleted) {
      throw new NotFoundException('Sport not found');
    }
    return deleted;
  }
}
