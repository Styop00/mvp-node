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
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { PoolsService } from './pools.service';
import { UpdatePoolDto } from './dto/input/update-pool.dto';
import { Pool } from './pools.model';
import { CreatePoolDto } from './dto/input/create-pool.dto';

@ApiTags('Pools')
@ApiBearerAuth()
@Controller({
  version: '5',
  path: 'pools',
})
export class PoolsController {
  constructor(private readonly poolsService: PoolsService) {}

  @ApiOperation({
    summary: 'Create pools for tournament',
  })
  @ApiResponse({ status: HttpStatus.CREATED, type: Pool })
  @Post()
  createMany(
    @Body()
    data: Array<CreatePoolDto>,
  ) {
    return this.poolsService.createMany(data);
  }
  @ApiOperation({
    summary: 'Create pools for tournament',
  })
  @ApiResponse({ status: HttpStatus.CREATED, type: Pool })
  @Post('recreate/:tournamentId')
  createOrUpdate(
    @Param('tournamentId') tournamentId: number,
    @Body()
    data: Array<CreatePoolDto>,
  ) {
    return this.poolsService.createOrUpdate(tournamentId, data);
  }

  @ApiOperation({
    summary: 'Get all pools',
  })
  @ApiResponse({ status: HttpStatus.OK, type: [Pool] })
  @Get()
  getAll(): Promise<Pool[]> {
    return this.poolsService.findAll();
  }

  @ApiOperation({
    summary: 'Delete pool',
  })
  @ApiResponse({ status: HttpStatus.OK })
  @ApiParam({
    name: 'id',
    description: 'The ID of the pool',
    example: '1',
  })
  @Delete(':id')
  destroy(@Param('id') id: number) {
    return this.poolsService.delete(id);
  }

  @ApiOperation({
    summary: 'Get pool by id',
  })
  @ApiResponse({ status: HttpStatus.OK, type: Pool })
  @ApiParam({
    name: 'id',
    description: 'The ID of the pool',
    example: '1',
  })
  @Get(':id')
  async getById(@Param('id') id: number): Promise<Pool> {
    const pool = await this.poolsService.findOne({
      where: { id },
    });
    if (pool) {
      return pool;
    }
    throw new NotFoundException('Pool not found');
  }

  @ApiOperation({
    summary: 'Update pool data',
  })
  @ApiResponse({ status: HttpStatus.OK, type: Number })
  @ApiParam({
    name: 'id',
    description: 'The ID of the pool',
    example: '1',
  })
  @Put(':id')
  async update(
    @Param('id') id: number,
    @Body()
    updatePoolDto: UpdatePoolDto,
  ): Promise<boolean> {
    return await this.poolsService.update(id, updatePoolDto);
  }
}
