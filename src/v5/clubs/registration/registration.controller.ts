import {
  Body,
  Controller,
  HttpStatus,
  NotFoundException,
  Param,
  Post,
  Query,
} from '@nestjs/common';
import { RegistrationService } from './registration.service';
import { CreateRegistrationDto } from './dto/create-registration.dto';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { Registration } from './registration.model';
import { Delete, Get, Put } from '@nestjs/common/decorators';
import {
  
  UpdateRegistrationDto,
} from './dto/update-registration.dto';

@ApiBearerAuth()
@ApiTags('Registrations')
@Controller({
  version: '5',
  path: 'registration',
})
export class RegistrationController {
  constructor(private readonly registrationService: RegistrationService) {}

  @ApiOperation({ summary: 'Create Registration' })
  @ApiResponse({ status: HttpStatus.CREATED, type: Registration })
  @Post()
  async create(@Body() createRegistrationDto: CreateRegistrationDto) {
    return await this.registrationService.create(createRegistrationDto);
  }

  @Post('bulk')
  async saveBulkRegistration(@Body() bulkRegistrationDto: UpdateRegistrationDto[]) {
    return await this.registrationService.saveBulkRegistration(
      bulkRegistrationDto,
    );
  }

  @ApiOperation({
    summary: 'Get all Registrations',
  })
  @ApiResponse({ status: HttpStatus.OK, type: [Registration] })
  @Get()
  async getRegistrations(
    @Query() queryParams: any,
  ): Promise<{ rows: Registration[]; count: number }> {
    return this.registrationService.findAndCountAll(queryParams);
  }

  @ApiOperation({ summary: 'Delete Registration' })
  @ApiResponse({ status: HttpStatus.OK })
  @ApiParam({
    name: 'id',
    description: 'The ID of the Registration',
    example: '1',
  })
  @Delete(':id')
  destroy(@Param('id') id: number) {
    return this.registrationService.delete(id);
  }

  @ApiOperation({ summary: 'Get Registration by id' })
  @ApiResponse({ status: HttpStatus.OK, type: Registration })
  @ApiParam({
    name: 'id',
    description: 'The ID of the Registration',
    example: '1',
  })
  @Get(':id')
  async getById(@Param() { id }): Promise<Registration> {
    const Registration = await this.registrationService.findOne({
      where: { id: id },
    });
    if (!Registration) {
      throw new NotFoundException(`Registration with id ${id} not found`);
    }
    return Registration;
  }

  @ApiOperation({ summary: 'Update Registration data' })
  @ApiResponse({ status: HttpStatus.OK, type: Number })
  @ApiParam({
    name: 'id',
    description: 'The ID of the Registration',
    example: '1',
  })
  @Put(':id')
  async update(
    @Param() { id },
    @Body() updateRegistrationDto: UpdateRegistrationDto,
  ): Promise<boolean> {
    return await this.registrationService.update(id, updateRegistrationDto);
  }
}
