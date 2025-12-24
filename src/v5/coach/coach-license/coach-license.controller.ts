import {
  Body,
  Controller,
  DefaultValuePipe,
  Get,
  HttpStatus,
  Post,
  Query,
} from '@nestjs/common';
import { CoachLicense } from './coach-license.model';
import { CoachLicenseService } from './coach-license.service';
import { CreateCoachLicenseDto } from './dto/create-coach-license.dto';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

@ApiTags('Coach Licenses')
@Controller({
  version: '5',
  path: 'coach-licenses',
})
export class CoachLicenseController {
  constructor(private readonly coachLicenseService: CoachLicenseService) {}

  @ApiOperation({ summary: 'Create Coach license' })
  @ApiResponse({ status: HttpStatus.CREATED, type: CoachLicense })
  @ApiBearerAuth()
  @Post()
  async create(
    @Body() createCoachLicenseDto: CreateCoachLicenseDto,
  ): Promise<CoachLicense> {
    return await this.coachLicenseService.create(createCoachLicenseDto);
  }

  @ApiOperation({ summary: 'Get all Coach Licenses' })
  @ApiResponse({ status: HttpStatus.OK, type: [CoachLicense] })
  @Get()
  async getAllCoachLicenses(
    @Query('orderBy', new DefaultValuePipe('id')) orderBy?: string,
    @Query('orderDirection', new DefaultValuePipe('asc'))
    orderDirection?: 'asc' | 'desc',
  ): Promise<CoachLicense[]> {
    return this.coachLicenseService.findAll(orderBy, orderDirection);
  }
}
