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
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { RolesGuard } from '../../auth/guards/can-activate.guard';
import { Roles } from '../../../libs/decorators/roles.decorator';
import { RolesEnum } from '../../../libs/enums/role.enum';
import { RegionsService } from './regions.service';
import { Region } from './regions.model';
import { CreateRegionDto } from './dto/input/create-region.dto';
import { UpdateRegionDto } from './dto/input/update-region.dto';

@ApiTags('Region')
@ApiBearerAuth()
@Controller({
  version: '5',
  path: 'regions',
})
export class RegionsController {
  constructor(private readonly regionService: RegionsService) {}

  @ApiOperation({
    summary: 'Create region',
  })
  @ApiResponse({ status: HttpStatus.CREATED, type: Region })
  @UseGuards(RolesGuard)
  @Roles(RolesEnum.SUPER_ADMIN)
  @Post()
  create(
    @Body()
    createRegionDto: CreateRegionDto,
  ) {
    return this.regionService.create(createRegionDto);
  }

  @ApiOperation({
    summary: 'Get all regions',
  })
  @ApiResponse({ status: HttpStatus.OK, type: [Region] })
  @Get()
  getAll(): Promise<Region[]> {
    return this.regionService.findAll();
  }

  @ApiOperation({
    summary: 'Delete region',
  })
  @ApiResponse({ status: HttpStatus.OK })
  @ApiParam({
    name: 'id',
    description: 'The ID of the region',
    example: '1',
  })
  @UseGuards(RolesGuard)
  @Roles(RolesEnum.SUPER_ADMIN)
  @Delete(':id')
  destroy(@Param('id') id: number) {
    return this.regionService.delete(id);
  }

  @ApiOperation({
    summary: 'Get region by id',
  })
  @ApiResponse({ status: HttpStatus.OK, type: Region })
  @ApiParam({
    name: 'id',
    description: 'The ID of the region',
    example: '1',
  })
  @Get(':id')
  async getById(@Param('id') id: number): Promise<Region> {
    const region = await this.regionService.findOne({
      where: { id },
    });
    if (region) {
      return region;
    }
    throw new NotFoundException('Region not found');
  }

  @ApiOperation({
    summary: 'Update region data',
  })
  @ApiResponse({ status: HttpStatus.OK, type: Number })
  @ApiParam({
    name: 'id',
    description: 'The ID of the region',
    example: '1',
  })
  @UseGuards(RolesGuard)
  @Roles(RolesEnum.SUPER_ADMIN)
  @Put(':id')
  async update(
    @Param('id') id: number,
    @Body()
    updateRegionDto: UpdateRegionDto,
  ): Promise<boolean> {
    return await this.regionService.update(id, updateRegionDto);
  }
}
