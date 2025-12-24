import {
  Body,
  Controller,
  Delete,
  Get,
  HttpStatus,
  Param,
  Post,
  Query,
} from '@nestjs/common';
import { Referee } from './referee.model';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { RefereeService } from './referee.service';
import { CreateRefereeDto } from './dto/create-referee.dto';
import { User } from '../users/users.model';

@ApiTags('Referees')
@Controller({
  version: '5',
  path: 'referees',
})
export class RefereeController {
  constructor(private readonly refereeService: RefereeService) {}

  @ApiOperation({ summary: 'Create Referee' })
  @ApiResponse({ status: HttpStatus.CREATED, type: Referee })
  @ApiBearerAuth()
  @Post()
  async create(@Body() createRefereeDto: CreateRefereeDto) {
    return await this.refereeService.createRef(createRefereeDto);
  }
  @ApiOperation({ summary: 'Get all Referees' })
  @ApiResponse({ status: HttpStatus.OK, type: [Referee] })
  @Get()
  async getAllReferees(@Query() queryParams: any) {
    return this.refereeService.findAllReferees(queryParams);
  }

  @ApiOperation({ summary: 'Delete a referee record' })
  @ApiResponse({ status: HttpStatus.OK })
  @ApiParam({
    name: 'id',
    description: 'The ID of the referee record',
    example: '1',
  })
  @Delete(':id')
  destroy(@Param('id') id: number) {
    return this.refereeService.delete(id);
  }

  @ApiOperation({ summary: 'Get a referee record' })
  @ApiResponse({ status: HttpStatus.OK })
  @ApiParam({
    name: 'id',
    description: 'The ID of the referee record',
    example: '1',
  })
  @Get(':id')
  getRefereeById(@Param('id') id: number) {
    return this.refereeService.findOne({ where: { id }, include: [User] });
  }
}
