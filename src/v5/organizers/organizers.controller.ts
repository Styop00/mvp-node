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
  UseGuards,
  Query,
  DefaultValuePipe,
} from '@nestjs/common';
import { CreateOrganizerDto } from './dto/input/create-organizer.dto';
import { OrganizersService } from './organizers.service';
import { Organizer } from './organizers.model';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { UpdateOrganizerDto } from './dto/input/update-organizer.dto';
import { RolesGuard } from 'src/auth/guards/can-activate.guard';

@ApiTags('Organizers')
@ApiBearerAuth()
@UseGuards(RolesGuard)
// @Roles(RolesEnum.ASSOCIATION_ADMIN)
@Controller({
  version: '5',
  path: 'organizers',
})
export class OrganizersController {
  constructor(private readonly organizersService: OrganizersService) {}

  @ApiOperation({
    summary: 'Create organizer',
  })
  @ApiResponse({ status: HttpStatus.CREATED, type: Organizer })
  @Post()
  create(@Body() createOrganizerDto: CreateOrganizerDto) {
    return this.organizersService.create(createOrganizerDto);
  }

  @ApiOperation({
    summary: 'Get all organizers',
  })
  @ApiResponse({ status: HttpStatus.OK, type: [Organizer] })
  @Get()
  async getAll(
    @Query('orderBy', new DefaultValuePipe('id')) orderBy?: string,
    @Query('orderDirection', new DefaultValuePipe('asc'))
    orderDirection?: 'asc' | 'desc',
  ) {
    return this.organizersService.findAll(orderBy, orderDirection);
  }

  @ApiOperation({
    summary: 'Delete organizer',
  })
  @ApiResponse({ status: HttpStatus.OK })
  @ApiParam({
    name: 'id',
    description: 'The ID of the organizer',
    example: '1',
  })
  @Delete(':id')
  destroy(@Param('id') id: number) {
    return this.organizersService.delete(id);
  }

  @ApiOperation({
    summary: 'Get organizer by id',
  })
  @ApiResponse({ status: HttpStatus.OK, type: Organizer })
  @ApiParam({
    name: 'id',
    description: 'The ID of the organizer',
    example: '1',
  })
  @Get(':id')
  async getById(@Param('id') id: number): Promise<object> {
    const organizer = await this.organizersService.findOne({ where: { id } });
    if (organizer) {
      return organizer;
    }
    throw new NotFoundException('Organizer not found');
  }

  @ApiOperation({
    summary: 'Update organizer data',
  })
  @ApiResponse({ status: HttpStatus.OK, type: Number })
  @ApiParam({
    name: 'id',
    description: 'The ID of the organizer',
    example: '1',
  })
  @Put(':id')
  async update(
    @Param('id') id: number,
    @Body() updateOrganizerDto: UpdateOrganizerDto,
  ): Promise<boolean> {
    return await this.organizersService.update(id, updateOrganizerDto);
  }
}
