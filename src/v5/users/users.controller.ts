import {
  Body,
  Controller,
  Delete,
  Get,
  Post,
  Put,
  Query,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common/decorators';
import { CreateUserDto } from './dto/input/create-user.dto';
import { UsersService } from './users.service';
import { User } from './users.model';
import {
  BadRequestException,
  HttpStatus,
  NotFoundException,
  Param,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { UpdateUserDto } from './dto/input/update-user.dto';
import { CreateUserByAdminDto } from './dto/input/create-user-byadmin.dto';
import { Roles } from 'libs/decorators/roles.decorator';
import { RolesEnum } from 'libs/enums/role.enum';
import { RolesGuard } from 'src/auth/guards/can-activate.guard';
import { FileInterceptor } from '@nestjs/platform-express';
import { Express } from 'express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { UserRoles } from '../roles/user-roles.module';

const fileFilter = (req: any, file: any, cb: any) => {
  const allowedMimeTypes = ['image/jpeg', 'image/png', 'image/jpg'];

  if (!allowedMimeTypes.includes(file.mimetype)) {
    return cb(
      new BadRequestException('Only .png, .jpeg and .jpg format allowed!'),
      false,
    );
  }
  cb(null, true);
};

@ApiTags('Users')
@ApiBearerAuth()
@UseGuards(RolesGuard)
@Controller({
  version: '5',
  path: 'users',
})
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @ApiOperation({ summary: 'Create user' })
  @ApiResponse({ status: HttpStatus.CREATED, type: User })
  @Post()
  create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.createUser(createUserDto);
  }

  @ApiOperation({ summary: 'Create user by Super Admin' })
  @ApiResponse({ status: HttpStatus.CREATED, type: User })
  @Roles(RolesEnum.SUPER_ADMIN)
  @Post('create-byadmin')
  createByAdmin(@Body() createUserDto: CreateUserByAdminDto) {
    return this.usersService.createUserByAdmin(createUserDto);
  }

  @ApiOperation({ summary: 'Get all user' })
  @ApiResponse({ status: HttpStatus.OK, type: [User] })
  @Get()
  async getUsers(
    @Query() queryParams: any,
  ): Promise<{ rows: User[]; count: number }> {
    const { clubId, roleId } = queryParams;
    if (clubId && roleId) {
      return await this.usersService.clubManagerNames(roleId, clubId);
    }
    return await this.usersService.findAndCountAll(queryParams);
  }

  @ApiOperation({ summary: 'Delete user' })
  @ApiResponse({ status: HttpStatus.OK })
  @ApiParam({
    name: 'id',
    description: 'The ID of the user',
    example: '1',
  })
  @Delete(':id')
  destroy(@Param() { id }) {
    return this.usersService.deleteUser(id);
  }

  @ApiOperation({ summary: 'Delete user roles' })
  @ApiResponse({ status: HttpStatus.OK })
  @ApiParam({
    name: 'id',
    description: 'The ID of the user',
    example: '1',
  })
  @Delete(':id/roles')
  async deleteRole(@Param() { id }, @Query() queryParams: any) {
    return await UserRoles.destroy({
      where: {
        userId: id,
        ...queryParams,
      },
    });
  }

  @ApiOperation({ summary: 'Get user by id' })
  @ApiResponse({ status: HttpStatus.OK, type: User })
  @ApiParam({
    name: 'id',
    description: 'The ID of the user',
    example: '1',
  })
  @Get(':id')
  async getById(@Param() { id }): Promise<object> {
    const user = await this.usersService.findOne({ id: id });
    if (user) {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { password, ...result } = user.dataValues;
      return result;
    }
    throw new NotFoundException('User not found');
  }

  @ApiOperation({ summary: 'Get team user by id' })
  @ApiResponse({ status: HttpStatus.OK, type: User })
  @ApiParam({
    name: 'id',
    description: 'The ID of the user',
    example: '1',
  })
  @Get('/teams/:id')
  async getTeamUserById(@Param() { id }, @Query() data: any) {
    return await this.usersService.findTeamUser(id, data);
  }

  @ApiOperation({ summary: 'Update user data' })
  @ApiResponse({ status: HttpStatus.OK, type: Number })
  @ApiParam({
    name: 'id',
    description: 'The ID of the user',
    example: '1',
  })
  @Put(':id')
  @UseInterceptors(
    FileInterceptor('picture', {
      storage: diskStorage({
        destination: './uploads',
        filename: (req, file, cb) => {
          const { id } = req.params;

          const random = Math.random().toString(36).substring(2, 12);

          const extension = extname(file.originalname);

          const fileName = `user-${id}-${random}${extension}`;

          cb(null, fileName);
        },
      }),
      fileFilter: fileFilter,
      limits: {
        fileSize: 2 * 1024 * 1024,
      },
    }),
  )
  async update(
    @UploadedFile() file: Express.Multer.File,
    @Param() { id },
    @Body() updateUserDto: UpdateUserDto,
  ): Promise<[affectedCount: number]> {
    if (file) {
      updateUserDto.picture = `${file.filename}`;
    }
    return await this.usersService.updateUser({ id: id }, updateUserDto);
  }
}
