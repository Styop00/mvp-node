import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { User } from './users.model';
import { CreateUserDto } from './dto/input/create-user.dto';
import { Op, Order, WhereOptions } from 'sequelize';
import * as bcrypt from 'bcryptjs';
import { UpdateUserDto } from './dto/input/update-user.dto';
import { Role } from '../roles/roles.model';
import { CreateUserByAdminDto } from './dto/input/create-user-byadmin.dto';
import { MailService } from 'libs/mail/mail.service';
import { JwtService } from '@nestjs/jwt';
import { UsersServiceOld } from 'src/old/users/users.service';
import { SeasonSport } from '../sports/season-sport/season-sport.model';
import { UserRoles } from '../roles/user-roles.module';
import { Team } from '../teams/teams.model';
import { Referee } from '../referee/referee.model';
import { Coach } from '../coach/coach.model';
import { Person } from '../person/person.model';
import { Club } from '../clubs/clubs.model';
import { Player } from '../player/player.model';
import { PlayerLicense } from '../player/player-license/player-license.model';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User) private userRepository: typeof User,
    private readonly mailService: MailService,
    private readonly jwtService: JwtService,
    private readonly userServiceOld: UsersServiceOld,
  ) {}

  /**
   * @param dto
   */
  async createUser(dto: CreateUserDto): Promise<User> {
    const lastUser = await this.userRepository.findOne({
      order: [['license', 'desc']],
    });
    dto.password = await bcrypt.hash(dto.password, 10);
    dto.email = dto.email.toLowerCase();
    dto.license = lastUser.license;
    const user = await this.userRepository.create(dto);
    const payload = { email: user.email, sub: user.id };
    const token = this.jwtService.sign(payload, { expiresIn: '1m' });
    this.mailService.sendMailCreatePassword(user.email, user.name, token);
    return user;
    // const role = await this.rolesService.getRoleByValue('user');
    // await user.$set('roles', [role.id]);
  }

  async createUserByAdmin(dto: CreateUserByAdminDto): Promise<User> {
    const lastUser = await this.userRepository.findOne({
      order: [['license', 'desc']],
    });
    dto.license = lastUser.license;
    if (process.env.NOD_ENV === 'prod') {
      try {
        await this.userServiceOld.register(
          dto.email.toLowerCase(),
          dto.name,
          dto.disableEmails ? 1 : 0,
          dto.license,
          dto.gender,
          dto.nationality,
          dto.birthYear,
          dto.birthMonth,
          dto.birthDay,
        );
      } catch (error) {
        console.log(error.message);
      }
    }

    dto.email = dto.email.toLowerCase();
    const user = await this.userRepository.create(dto);
    const { email, id, name } = user;
    const payload = { email: email, sub: id };
    const token = this.jwtService.sign(payload, { expiresIn: '1m' });

    this.mailService.sendMailCreatePassword(email, name, token);
    return user;
  }

  async verifyUser(condition: WhereOptions<User>) {
    const user = await this.userRepository.findOne({ where: condition });
    if (!user) {
      throw new NotFoundException('User not found');
    }
    user.isVerified = true;
    await user.save();
    return user;
  }

  async getUsers(
    orderBy: string = 'id',
    orderDirection: 'asc' | 'desc' = 'asc',
  ): Promise<User[]> {
    const order: Order = [[orderBy, orderDirection]];

    return await this.userRepository.findAll({
      include: [Role],
      attributes: { exclude: ['password'] },
      order,
    });
  }

  async findAndCountAll(
    conditions?: any,
  ): Promise<{ rows: User[]; count: number }> {
    try {
      const { orderBy, orderDirection, page, limit, searchTerm, role, clubId } =
        conditions;

      const roleIds = [5, 6, 7, 8, 9, 11];

      let searchConditions: any = {};

      let userIds = [];

      if (role) {
        const userRoles = await UserRoles.findAll({
          where: { roleId: role },
          attributes: ['userId'],
        });

        userIds = userRoles.map((userRole) => userRole.userId);
      }

      if (searchTerm) {
        searchConditions = {
          [Op.or]: [
            { name: { [Op.iLike]: `%${searchTerm}%` } },
            { email: { [Op.iLike]: `%${searchTerm}%` } },
          ],
        };
      }

      if (clubId) {
        const userRoles = await UserRoles.findAll({
          where: {
            clubId: clubId,
            roleId: { [Op.in]: role ? [role] : roleIds },
          },
          attributes: ['userId'],
        });

        userIds = userRoles.map((userRole) => userRole.userId);

        if (!userIds.length) {
          return { rows: [], count: 0 };
        }
      }

      return await this.userRepository.findAndCountAll({
        include: [{ model: Role, attributes: ['id', 'description'] }],
        attributes: {
          exclude: [
            'password',
            'picture',
            'googleAccountId',
            'createdAt',
            'updatedAt',
          ],
        },
        where: {
          ...searchConditions,
          ...(userIds.length ? { id: { [Op.in]: userIds } } : {}),
        },
        order: [[orderBy ?? 'id', orderDirection ?? 'ASC']],
        limit: limit ?? 20,
        offset: ((page ?? 1) - 1) * (limit ?? 20),
        distinct: true,
      });
    } catch (e) {
      throw new Error(e);
    }
  }

  async findAllClubUsers(conditions?: any) {
    const { clubId, seasonSportId } = conditions;

    let userIds = [];

    if (clubId) {
      const userRoles = await UserRoles.findAll({
        where: {
          clubId: clubId,
          seasonSportId: seasonSportId,
        },
        attributes: ['userId'],
      });

      userIds = userRoles.map((userRole) => userRole.userId);
    }

    return await this.userRepository.findAll({
      include: [
        {
          model: Role,
          attributes: ['id', 'description'],
          through: {
            where: {
              seasonSportId: seasonSportId,
              userRoleApprovedByUserId: { [Op.gte]: 0 },
            },
          },
          required: true,
        },
      ],
      attributes: {
        exclude: [
          'password',
          'picture',
          'googleAccountId',
          'createdAt',
          'updatedAt',
        ],
      },
      where: {
        ...(clubId ? { id: { [Op.in]: userIds } } : {}),
      },
      order: [['name', 'ASC']],
    });
  }

  async findAndCountAllClubOrTeamUsers(
    conditions?: any,
  ): Promise<{ rows: User[]; count: number }> {
    try {
      const {
        orderBy,
        orderDirection,
        page,
        limit,
        searchTerm,
        clubId,
        teamId,
        seasonSportId,
      } = conditions;

      let { roles } = conditions;

      let searchConditions: any = {};

      let userIds = [];

      if (searchTerm) {
        searchConditions = {
          [Op.or]: [
            { name: { [Op.iLike]: `%${searchTerm}%` } },
            { email: { [Op.iLike]: `%${searchTerm}%` } },
          ],
        };
      }

      if (typeof roles !== 'object' && roles) {
        roles = [roles];
      }

      if (clubId) {
        const userRoles = await UserRoles.findAll({
          where: {
            clubId: clubId,
            seasonSportId: seasonSportId,
            ...(roles
              ? { roleId: { [Op.in]: roles.map((role) => Number(role)) } }
              : {}),
          },
          attributes: ['userId'],
        });

        userIds = userRoles.map((userRole) => userRole.userId);
      }

      if (teamId) {
        const userRoles = await UserRoles.findAll({
          where: {
            teamId: teamId,
            seasonSportId: seasonSportId,
            ...(roles
              ? { roleId: { [Op.in]: roles.map((role) => Number(role)) } }
              : {}),
          },
          attributes: ['userId'],
        });

        userIds = userRoles.map((userRole) => userRole.userId);
      }

      const users = await this.userRepository.findAndCountAll({
        include: [
          {
            model: Role,
            attributes: ['id', 'description'],
            through: {
              where: {
                seasonSportId: seasonSportId,
                userRoleApprovedByUserId: { [Op.gte]: 0 },
              },
            },
            required: true,
          },
          {
            model: Team,
            attributes: ['id', 'localName', 'tournamentName'],
            include: [
              {
                model: Club,
                attributes: ['id', 'name'],
              },
            ],
          },
          {
            model: Referee,
            attributes: ['id', 'license'],
          },
        ],
        attributes: {
          exclude: [
            'password',
            'picture',
            'googleAccountId',
            'createdAt',
            'updatedAt',
          ],
        },
        where: {
          ...searchConditions,
          ...(clubId || teamId ? { id: { [Op.in]: userIds } } : {}),
        },
        order: [[orderBy ?? 'id', orderDirection ?? 'ASC']],
        limit: limit ?? 20,
        offset: ((page ?? 1) - 1) * (limit ?? 20),
        distinct: true,
      });

      const coaches = await Coach.findAll({
        include: [
          {
            model: Person,
            where: {
              userId: {
                [Op.in]: users.rows.map((user) => user.id),
              },
              seasonSportId: seasonSportId,
              isActive: true,
            },
          },
        ],
      });

      if (coaches.length) {
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-expect-error
        users.rows = users.rows.map((user) => {
          return {
            ...user.dataValues,
            coachLicense: coaches.find(
              (coach) => coach.person.userId === user.id,
            ),
          };
        });
      }
      return users;
    } catch (e) {
      throw new Error(e);
    }
  }

  async clubManagerNames(roleId: number, clubId: number) {
    const userRoles = await UserRoles.findAll({
      where: { roleId: roleId, clubId: clubId },
    });

    const userIds = userRoles.map((userRole) => userRole.dataValues.userId);

    const options: any = {
      where: { id: userIds },
    };
    return this.userRepository.findAndCountAll(options);
  }

  async findOne(condition: WhereOptions<User>): Promise<User> {
    return await this.userRepository.findOne({
      where: condition,
      include: [UserRoles, Role, SeasonSport],
    });
  }

  async findTeamUser(id: number, query: any) {
    const { seasonSportId } = query;
    const user = await this.userRepository.findOne({
      where: {
        id: id,
      },
      attributes: {
        exclude: [
          'password',
          'picture',
          'googleAccountId',
          'createdAt',
          'updatedAt',
        ],
      },
      include: [
        {
          model: UserRoles,
          where: {
            seasonSportId: seasonSportId,
            userRoleApprovedByUserId: { [Op.gte]: 0 },
          },
          required: false,
        },
        {
          model: Role,
          through: {
            where: { seasonSportId: seasonSportId },
          },
        },
        {
          model: Team,
          through: {
            where: {
              seasonSportId: seasonSportId,
            },
          },
          include: [Club],
        },
        {
          model: Club,
          through: {
            where: {
              seasonSportId: seasonSportId,
            },
          },
        },
      ],
    });

    const person = await Person.findOne({
      where: { seasonSportId: seasonSportId, userId: user.id },
      include: [
        {
          model: Player,
          required: true,
          include: [PlayerLicense],
        },
      ],
    });
    if (person) {
      return {
        ...user.dataValues,
        player: person.dataValues.player,
      };
    }
    return user;
  }

  async deleteUser(id: number) {
    return await this.userRepository.destroy({ where: { id: id } });
  }

  async updateUser(
    condition: any,
    dto: UpdateUserDto,
  ): Promise<[affectedCount: number]> {
    if (dto.email) {
      const check = await this.userRepository.findOne({
        where: {
          id: { [Op.not]: condition.id },
          email: dto.email,
        },
      });

      if (check) {
        throw new BadRequestException('Email must be unique.');
      }
    }
    return await this.userRepository.update(dto, {
      where: condition,
    });
  }
}
