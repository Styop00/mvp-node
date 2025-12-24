import { Injectable } from '@nestjs/common';
import { CreateRoleDto } from './dto/create-role.dto';
import { InjectModel } from '@nestjs/sequelize';
import { Role } from './roles.model';
import { CommonService } from 'libs/common/common-service';
import { UsersService } from '../users/users.service';
import { PersonService } from '../person/person.service';
import { TeamsService } from '../teams/teams.service';
import { UserRoles } from './user-roles.module';
import { Op } from 'sequelize';
import { MessagesService } from '../messages/messages.service';
import { User } from '../users/users.model';
import { ClubsService } from '../clubs/clubs.service';
import { Club } from '../clubs/clubs.model';
import { Team } from '../teams/teams.model';

@Injectable()
export class RolesService extends CommonService<Role> {
  constructor(
    @InjectModel(Role) private roleRepository: typeof Role,
    readonly userService: UsersService,
    readonly personService: PersonService,
    readonly teamService: TeamsService,
    readonly messageService: MessagesService,
    readonly clubService: ClubsService,
  ) {
    super(Role);
  }

  async createRole(dto: CreateRoleDto) {
    return await this.roleRepository.create(dto);
  }

  async getRoleByValue(value: string) {
    return await this.roleRepository.findOne({ where: { value: value } });
  }

  /**
   * assign role to user
   * @param authUser
   * @param userId
   * @param roleId
   * @param seasonSportId
   * @param approvedBy
   * @param teamId
   * @param clubId
   */
  async addUserRole(
    authUser: User,
    userId: number,
    roleId: number,
    seasonSportId: number,
    approvedBy?: number,
    teamId?: number | null,
    clubId?: number | null,
  ) {
    if (roleId === 10) {
      approvedBy = 1;
    }

    let userRoleId = 0;

    if (teamId && !clubId) {
      const team = await this.teamService.findOne({ where: { id: teamId } });
      clubId = team.clubId;
    }

    if (roleId >= 5 && roleId <= 10 && clubId > 0 && teamId > 0) {
      let userRole = await UserRoles.findOne({
        where: {
          userRoleApprovedByUserId: { [Op.gte]: 0 },
          userId: userId,
          roleId: roleId,
          teamId: {
            [Op.or]: { [Op.in]: [0, teamId ? teamId : 0], [Op.is]: null },
          },
          clubId: clubId,
        },
      });

      if (userRole) {
        userRoleId = userRole.id;
      } else {
        userRole = await UserRoles.findOne({
          where: {
            userRoleApprovedByUserId: { [Op.lt]: 0 },
            userId: userId,
            roleId: roleId,
            teamId: {
              [Op.or]: { [Op.in]: [0, teamId ? teamId : 0], [Op.is]: null },
            },
            clubId: clubId,
          },
        });
        userRoleId = userRole ? userRole.id : null;
      }
    }

    if (userRoleId) {
      await UserRoles.update(
        {
          userId: userId,
          roleId: roleId,
          clubId: clubId ? clubId : null,
          teamId: teamId ? teamId : null,
          userRoleApprovedByUserId: approvedBy,
          seasonSportId: seasonSportId,
        },
        {
          where: {
            id: userRoleId,
          },
        },
      );
    } else {
      const userRole = await UserRoles.findOne({
        where: {
          userId: userId,
          roleId: roleId,
          teamId: teamId ? teamId : null,
          clubId: clubId ? clubId : null,
          seasonSportId: seasonSportId,
        },
      });
      if (userRole) {
        userRole.userRoleApprovedByUserId = approvedBy;
        await userRole.save();
      } else {
        await UserRoles.create({
          userId: userId,
          roleId: roleId,
          clubId: clubId ? clubId : null,
          teamId: teamId ? teamId : null,
          userRoleApprovedByUserId: approvedBy,
          seasonSportId: seasonSportId,
        });
      }
    }

    const role = await this.model.findOne({ where: { id: roleId } });
    const user = await this.userService.findOne({ id: authUser.id });

    let assignTarget = 'the club';

    if (teamId) {
      const team = await this.teamService.findOne({ where: { id: teamId } });
      assignTarget = team.tournamentName;
    } else if (clubId) {
      const club = await this.clubService.findOne({ where: { id: clubId } });
      assignTarget = club.name;
    }

    if (approvedBy) {
      await this.messageService.create({
        typeId: 1,
        toId: userId,
        userId: authUser.id === userId ? 1473 : authUser.id,
        html: `You have been assigned the role <strong>${role.description}</strong> for <strong>${assignTarget}</strong> by <strong>${user.name}</strong>. <br /><br />Download the MVP App in the App Store or Google Play to use your new role :-)`,
      });
    } else if (teamId) {
      const coaches = await UserRoles.findAll({
        where: {
          userRoleApprovedByUserId: { [Op.gte]: 0 },
          roleId: { [Op.in]: [5, 6, 7] },
          teamId: teamId,
        },
        include: [User],
      });

      for (const coach of coaches) {
        await this.messageService.create({
          typeId: 1,
          toId: coach.userId,
          userId: 1473,
          html: `${user.name} has applied for role <strong> ${role.description} </strong> for <strong>${assignTarget}</strong>. <br /><br />Press the APPROVE ROLES menu in MVP App or MVP Web to reject or approve`,
        });
      }
    }

    await this.personService.syncUserWithPerson(userId, seasonSportId);
  }

  /**
   * deny role for the user
   * @param authUser
   * @param userId
   * @param userRoleIds
   */
  async detachUserRole(
    authUser: User,
    userId: number,
    userRoleIds: Array<number>,
  ) {
    const userRoles = await UserRoles.findAll({
      where: {
        id: { [Op.in]: userRoleIds },
      },
      include: [Club, Team, Role],
    });

    for (const userRole of userRoles) {
      let target = '';
      if (userRole.team) {
        target = userRole.team.localName;
      } else if (userRole.club) {
        target = userRole.club.name;
      }

      if (userRole.roleId >= 5 && userRole.roleId <= 9 && !userRole.teamId) {
        const check = await UserRoles.findOne({
          where: {
            id: { [Op.not]: userRole.id },
            userId: userRole.userId,
            roleId: userRole.roleId,
            seasonSportId: userRole.seasonSportId,
            userRoleApprovedByUserId: { [Op.gt]: 0 },
          },
        });

        if (check) {
          target = '';
        }
      }

      if (target && userRole.role?.description) {
        await this.messageService.create({
          typeId: 1,
          toId: userRole.userId,
          userId: authUser.id === userId ? 1473 : authUser.id,
          html: `Your role <strong>${userRole.role.description}</strong> for <strong>${target}</strong> is DELETED by <strong>${authUser.name}</strong>`,
        });
      }
    }

    await UserRoles.update(
      {
        userRoleApprovedByUserId: -1,
      },
      {
        where: {
          id: { [Op.in]: userRoleIds },
        },
      },
    );
    await this.personService.syncUserWithPerson(
      userId,
      userRoles[0]?.seasonSportId,
    );

    return true;
  }

  /**
   * approve role for the user
   * @param authUser
   * @param userId
   * @param userRoleIds
   */
  async approveUserRole(
    authUser: User,
    userId: number,
    userRoleIds: Array<number>,
  ) {
    const userRoles = await UserRoles.findAll({
      where: {
        id: { [Op.in]: userRoleIds },
      },
      include: [Club, Team, Role],
    });

    for (const userRole of userRoles) {
      let target = '';
      if (userRole.team) {
        target = userRole.team.localName;
      } else if (userRole.club) {
        target = userRole.club.name;
      }

      if (target && userRole.role?.description) {
        await this.messageService.create({
          typeId: 1,
          toId: userRole.userId,
          userId: authUser.id === userId ? 1473 : authUser.id,
          html: `Your role <strong>${userRole.role.description}</strong> for <strong>${target}</strong> is APPROVED by <strong>${authUser.name}</strong>. <br /><br />Download the MVP App in the App Store or Google Play to use your new role :-)`,
        });
      }
    }

    await UserRoles.update(
      {
        userRoleApprovedByUserId: 1,
      },
      {
        where: {
          id: { [Op.in]: userRoleIds },
        },
      },
    );

    await this.personService.syncUserWithPerson(
      userId,
      userRoles[0].seasonSportId,
    );
    return true;
  }
}
