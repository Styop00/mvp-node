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
import { UserSeasonSportsService } from './user-season-sports.service';
import { UserSeasonSport } from './user-season-sports.model';
import { CreateUserSeasonSportsDto } from './dto/input/create-user-season-sports.dto';
import { UpdateUserSeasonSportsDto } from './dto/input/update-user-season-sports.dto';

@ApiTags('User Season Sport')
@ApiBearerAuth()
@Controller('user-season-sports')
export class UserSeasonSportsController {
  constructor(
    private readonly userSeasonSportsService: UserSeasonSportsService,
  ) {}

  @ApiOperation({
    summary: 'Create user season sport',
  })
  @ApiResponse({ status: HttpStatus.CREATED, type: UserSeasonSport })
  @Post()
  create(
    @Body()
    createUserSeasonSportsDto: CreateUserSeasonSportsDto,
  ) {
    return this.userSeasonSportsService.create(createUserSeasonSportsDto);
  }

  @ApiOperation({
    summary: 'Get all user season sports',
  })
  @UseGuards(RolesGuard)
  @Roles(RolesEnum.SUPER_ADMIN)
  @ApiResponse({ status: HttpStatus.OK, type: [UserSeasonSport] })
  @Get()
  getAll(): Promise<UserSeasonSport[]> {
    return this.userSeasonSportsService.findAll();
  }

  @ApiOperation({
    summary: 'Delete user season sport',
  })
  @ApiResponse({ status: HttpStatus.OK })
  @ApiParam({
    name: 'id',
    description: 'The ID of the user season sport',
    example: '1',
  })
  @Delete(':id')
  destroy(@Param('id') id: number) {
    return this.userSeasonSportsService.delete(id);
  }

  @ApiOperation({
    summary: 'Get user season sport by id',
  })
  @ApiResponse({ status: HttpStatus.OK, type: UserSeasonSport })
  @ApiParam({
    name: 'id',
    description: 'The ID of the user season sport',
    example: '1',
  })
  @Get(':id')
  async getById(@Param('id') id: number): Promise<UserSeasonSport> {
    const userSeasonSport = await this.userSeasonSportsService.findOne({
      where: { id },
    });
    if (userSeasonSport) {
      return userSeasonSport;
    }
    throw new NotFoundException('User Season Sport not found');
  }

  @ApiOperation({
    summary: 'Update user season sport data',
  })
  @ApiResponse({ status: HttpStatus.OK, type: Number })
  @ApiParam({
    name: 'id',
    description: 'The ID of the user season sport',
    example: '1',
  })
  @Put(':id')
  async update(
    @Param('id') id: number,
    @Body()
    updateUserSeasonSportsDto: UpdateUserSeasonSportsDto,
  ): Promise<boolean> {
    return await this.userSeasonSportsService.update(
      id,
      updateUserSeasonSportsDto,
    );
  }
}
