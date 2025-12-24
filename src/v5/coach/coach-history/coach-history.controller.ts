import {
  Body,
  Controller,
  DefaultValuePipe,
  Get,
  HttpStatus,
  Post,
  Query,
  Param,
} from '@nestjs/common';
import { CoachHistory } from './coach-history.model';
import { CoachHistoryService } from './coach-history.service';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { CreateCoachHistoryDto } from './dto/create-coach-history.dto';

@ApiTags('Coach History')
@Controller({
  version: '5',
  path: 'coach-history',
})
export class CoachHistoryController {
  constructor(private readonly coachHistoryService: CoachHistoryService) {}

  @ApiOperation({ summary: 'Create Coach History' })
  @ApiResponse({ status: HttpStatus.CREATED, type: CoachHistory })
  @ApiBearerAuth()
  @Post()
  async create(
    @Body() createCoachHistoryDto: CreateCoachHistoryDto,
  ): Promise<CoachHistory> {
    return await this.coachHistoryService.create(createCoachHistoryDto);
  }

  @ApiOperation({ summary: 'Get all Coach Histories' })
  @ApiResponse({ status: HttpStatus.OK, type: [CoachHistory] })
  @Get()
  async getAllCoachHistories(
    @Query('orderBy', new DefaultValuePipe('id')) orderBy?: string,
    @Query('orderDirection', new DefaultValuePipe('asc'))
    orderDirection?: 'asc' | 'desc',
  ): Promise<CoachHistory[]> {
    return this.coachHistoryService.findAll(orderBy, orderDirection);
  }

  @ApiOperation({ summary: 'Get Coach History by ID' })
  @ApiResponse({ status: HttpStatus.OK, type: CoachHistory })
  @Get(':id')
  async getCoachHistoryById(@Param('id') id: number): Promise<CoachHistory> {
    return this.coachHistoryService.findOne({ where: { id } });
  }
}
