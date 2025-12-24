import {
  Body,
  Controller,
  DefaultValuePipe,
  Get,
  HttpStatus,
  Param,
  Post,
  Query,
  Req,
} from '@nestjs/common';
import { RolesService } from './roles.service';
import { CreateRoleDto } from './dto/create-role.dto';
import { Role } from './roles.model';
import { Public } from '../../metadatas/public-route';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { Request } from 'express';
import { User } from '../users/users.model';
import { AssignUserRoleDto } from './dto/assign-user-role.dto';
import { Delete } from '@nestjs/common/decorators';

@ApiTags('User Roles')
@Controller({
  version: '5',
  path: 'roles',
})
export class RolesController {
  constructor(private readonly rolesService: RolesService) {}

  @ApiOperation({ summary: 'Create Role' })
  @ApiResponse({ status: HttpStatus.CREATED, type: Role })
  @ApiBearerAuth()
  @Post()
  async create(@Body() createRoleDto: CreateRoleDto): Promise<Role> {
    return await this.rolesService.createRole(createRoleDto);
  }

  @ApiOperation({ summary: 'Get Role by name' })
  @ApiResponse({ status: HttpStatus.CREATED, type: Role })
  @Public()
  @Get(':value')
  async getByValue(@Param() { value }): Promise<Role> {
    return await this.rolesService.getRoleByValue(value);
  }

  @ApiOperation({ summary: 'Assign user to role' })
  @ApiResponse({ status: HttpStatus.CREATED, type: Role })
  @ApiBearerAuth()
  @Post(':roleId/users/:userId')
  async assignUserRole(
    @Param() { roleId, userId },
    @Req() req: Request,
    @Body() data: AssignUserRoleDto,
  ) {
    const user = req.user as User;
    return await this.rolesService.addUserRole(
      user,
      userId,
      roleId,
      data.seasonSportId,
      user.id,
      data.teamId,
      data.clubId,
    );
  }

  @ApiOperation({ summary: 'DetachUserRoles' })
  @ApiResponse({ status: HttpStatus.CREATED, type: Role })
  @ApiBearerAuth()
  @Delete('/users/:userId')
  async detachUserRoles(
    @Param() { userId },
    @Req() req: Request,
    @Query() data: any,
  ) {
    const user = req.user as User;
    let { userRoles } = data;
    if (typeof userRoles !== 'object') {
      userRoles = [userRoles];
    }
    return await this.rolesService.detachUserRole(user, userId, userRoles);
  }

  @ApiOperation({ summary: 'DetachUserRoles' })
  @ApiResponse({ status: HttpStatus.CREATED, type: Role })
  @ApiBearerAuth()
  @Post('/users/:userId')
  async approveUserRoles(
    @Param() { userId },
    @Req() req: Request,
    @Query() data: any,
  ) {
    const user = req.user as User;
    let { userRoles } = data;
    if (typeof userRoles !== 'object') {
      userRoles = [userRoles];
    }
    return await this.rolesService.approveUserRole(user, userId, userRoles);
  }

  @ApiOperation({
    summary: 'Get all Roles',
  })
  @ApiResponse({ status: HttpStatus.OK, type: [Role] })
  @Get()
  async getAll(
    @Query('orderBy', new DefaultValuePipe('id')) orderBy?: string,
    @Query('orderDirection', new DefaultValuePipe('asc'))
    orderDirection?: 'asc' | 'desc',
  ) {
    return this.rolesService.findAll({ orderBy, orderDirection });
  }
}
