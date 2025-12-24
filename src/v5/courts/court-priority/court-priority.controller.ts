import {
  Controller,
  HttpStatus,
  NotFoundException,
  Param,
} from '@nestjs/common';
import { CourtPriorityService } from './court-priority.service';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { Body, Delete, Get, Post, Query } from '@nestjs/common/decorators';
import { CourtPriority } from './court-priority.model';
import { CreateCourtPriorityDto } from './dto/create-court-priority.dto';

@ApiTags('Courts')
@ApiBearerAuth()
@Controller({
  version: '5',
  path: 'court-priorities',
})
export class CourtPriorityController {
  constructor(private readonly courtPriorityService: CourtPriorityService) {}

  @ApiOperation({ summary: 'Create court priority' })
  @ApiResponse({ status: HttpStatus.OK })
  create(@Body() courtPriorityCreateDto: CreateCourtPriorityDto) {
    return this.courtPriorityService.create(courtPriorityCreateDto);
  }

  @ApiOperation({ summary: 'Bulk create court priority' })
  @ApiResponse({ status: HttpStatus.OK })
  @Post('/bulk')
  createBulk(
    @Query('clubId') clubId: number,
    @Body() courtPriorityCreateDto: CreateCourtPriorityDto[],
  ) {
    return this.courtPriorityService.createAndUpdate(
      courtPriorityCreateDto,
      clubId,
    );
  }

  @ApiOperation({ summary: 'Delete court priority' })
  @ApiResponse({ status: HttpStatus.OK })
  @ApiParam({
    name: 'id',
    description: 'The ID of the court priority',
    example: '1',
  })
  @Delete(':id')
  destroy(@Param('id') id: number) {
    return this.courtPriorityService.delete(id);
  }

  @ApiOperation({ summary: 'Get court priority by id' })
  @ApiResponse({ status: HttpStatus.OK, type: CourtPriority })
  @ApiParam({
    name: 'id',
    description: 'The ID of the court priority',
    example: '1',
  })
  @Get(':id')
  async getById(@Param() { id }): Promise<CourtPriority> {
    const court = await this.courtPriorityService.findOne({
      where: { id: id },
    });
    if (!court) {
      throw new NotFoundException(`court priority with id ${id} not found`);
    }
    return court;
  }
}
