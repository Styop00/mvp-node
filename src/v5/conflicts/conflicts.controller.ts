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
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { ConflictsService } from './conflicts.service';
import { Conflict } from './conflicts.model';
import { CreateConflictDto } from './dto/input/create-conflict.dto';
import { UpdateConflictDto } from './dto/input/update-conflict.dto';

@ApiBearerAuth()
@ApiTags('Conflicts')
@Controller({
  version: '5',
  path: 'conflicts',
})
export class ConflictsController {
  constructor(
    private readonly conflictService: ConflictsService,
  ) {}

  @ApiOperation({
    summary: 'Create conflicts',
  })
  @ApiResponse({ status: HttpStatus.CREATED, type: Conflict })
  @Post()
  create(@Body() createConflictDto: CreateConflictDto) {
    return this.conflictService.create(createConflictDto);
  }

  @ApiOperation({
    summary: 'Get all conflicts',
  })
  @ApiResponse({ status: HttpStatus.OK, type: [Conflict] })
  @Get()
  getAll(@Query() queryParams: any): Promise<Conflict[]> {
    const { orderBy, orderDirection, ...query } = queryParams;
    return this.conflictService.findAll({
      where: query,
      order: [[orderBy ?? 'id', orderDirection ?? 'ASC']],
    });
  }

  @ApiOperation({
    summary: 'Delete conflict',
  })
  @ApiResponse({ status: HttpStatus.OK })
  @ApiParam({
    name: 'id',
    description: 'The ID of the conflict',
    example: '1',
  })
  @Delete(':id')
  destroy(@Param('id') id: number) {
    return this.conflictService.delete(id);
  }

  @ApiOperation({
    summary: 'Get conflict by id',
  })
  @ApiResponse({ status: HttpStatus.OK, type: Conflict })
  @ApiParam({
    name: 'id',
    description: 'The ID of the conflict',
    example: '1',
  })
  @Get(':id')
  async getById(@Param('id') id: number): Promise<Conflict> {
    const conflict = await this.conflictService.findOne({ where: { id } });
    if (conflict) {
      return conflict;
    }
    throw new NotFoundException('Conflict not found');
  }

  @ApiOperation({
    summary: 'Update conflict data',
  })
  @ApiResponse({ status: HttpStatus.OK, type: Number })
  @ApiParam({
    name: 'id',
    description: 'The ID of the conflict',
    example: '1',
  })
  @Put(':id')
  async update(
    @Param('id') id: number,
    @Body() updateConflictDto: UpdateConflictDto,
  ): Promise<boolean> {
    return await this.conflictService.update(id, updateConflictDto);
  }
}
