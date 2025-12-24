import {
  Controller,
  HttpStatus,
  Param,
  Query,
  Delete,
  Get,
  DefaultValuePipe,
  Body,
  Post,
} from '@nestjs/common';
import { CoachEducation } from './coach-education.model';
import { CoachEducationService } from './coach-education.service';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { CreateCoachEducationDto } from './dto/create-coach-education.dto';
import { CoachEducationLicenseType } from '../coach-education-license-type.model';
import { Coach } from '../coach.model';

@ApiTags('Coach Education')
@ApiBearerAuth()
@Controller({
  version: '5',
  path: 'coach-education',
})
export class CoachEducationController {
  constructor(private readonly coachEducationService: CoachEducationService) {}

  @ApiOperation({ summary: 'Get all Coach Licenses' })
  @ApiResponse({ status: HttpStatus.OK, type: [CoachEducation] })
  @Post()
  async createEducation(
    @Body() createCoachEducationDto: CreateCoachEducationDto,
  ) {
    return this.coachEducationService.createEducation(createCoachEducationDto);
  }

  @ApiOperation({ summary: 'Get all Coach Licenses' })
  @ApiResponse({ status: HttpStatus.OK, type: [CoachEducation] })
  @Get()
  async getAllCoachEducations(
    @Query('orderBy', new DefaultValuePipe('id')) orderBy?: string,
    @Query('orderDirection', new DefaultValuePipe('asc'))
    orderDirection?: 'asc' | 'desc',
  ): Promise<CoachEducation[]> {
    return this.coachEducationService.findAll(orderBy, orderDirection);
  }

  @ApiOperation({ summary: 'Delete a coach education record' })
  @ApiResponse({ status: HttpStatus.OK })
  @ApiParam({
    name: 'id',
    description: 'The ID of the coach education record',
    example: '1',
  })
  @Delete(':id')
  destroy(@Param('id') id: number) {
    return this.coachEducationService.update(id, { deleted: true });
  }

  @ApiOperation({ summary: 'Get coach education record by ID' })
  @ApiResponse({ status: HttpStatus.OK, type: CoachEducation })
  @ApiParam({
    name: 'id',
    description: 'The ID of the coach education record',
    example: '1',
  })
  @Get(':id')
  async getById(@Param('id') id: number): Promise<CoachEducation> {
    const coachEducation = await this.coachEducationService.findOne({
      where: { id, deleted: false },
      include: [CoachEducationLicenseType, Coach],
    });
  
    return coachEducation;
  }
}
