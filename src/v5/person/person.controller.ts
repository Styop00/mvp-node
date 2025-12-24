import {
  Body,
  Controller,
  DefaultValuePipe,
  Get,
  HttpStatus,
  Param,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { Person } from './person.model';
import { PersonService } from './person.service';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { CreatePersonDto } from './dto/create-person.dto';
import { UpdatePersonDto } from './dto/update-person.dto';
import { PlayerLicenseDto } from './dto/player-license.dto';

@ApiTags('Persons')
@Controller({
  version: '5',
  path: 'persons',
})
export class PersonController {
  constructor(private readonly personService: PersonService) {}

  @ApiOperation({ summary: 'Create Person' })
  @ApiResponse({ status: HttpStatus.CREATED, type: Person })
  @ApiBearerAuth()
  @Post()
  async create(@Body() createPersonDto: CreatePersonDto): Promise<Person> {
    return await this.personService.create(createPersonDto);
  }

  @ApiOperation({ summary: 'Get all Persons' })
  @ApiResponse({ status: HttpStatus.OK, type: [Person] })
  @Get()
  async getAllPersons(
    @Query('orderBy', new DefaultValuePipe('id')) orderBy?: string,
    @Query('orderDirection', new DefaultValuePipe('asc'))
    orderDirection?: 'asc' | 'desc',
  ): Promise<Person[]> {
    return this.personService.findAll(orderBy, orderDirection);
  }

  @ApiOperation({ summary: 'Edit a player license' })
  @ApiResponse({ status: HttpStatus.OK })
  @ApiParam({
    name: 'id',
    description: 'The ID of the person record',
    example: '1',
  })
  @Put('player-license')
  async updatePlayerLicense(@Body() updatePlayerLicenseDto: PlayerLicenseDto) {
    return await this.personService.savePlayerLicense(updatePlayerLicenseDto);
  }

  @ApiOperation({ summary: 'Edit a person record' })
  @ApiResponse({ status: HttpStatus.OK })
  @ApiParam({
    name: 'id',
    description: 'The ID of the person record',
    example: '1',
  })
  @Put(':id')
  async update(
    @Param('id') id: number,
    @Body() updatePersonDto: UpdatePersonDto,
  ) {
    return await this.personService.updatePersonAndUserName(
      id,
      updatePersonDto,
    );
  }
}
