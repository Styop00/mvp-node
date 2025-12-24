import { forwardRef, Inject, Injectable } from '@nestjs/common';
import { CommonService } from 'libs/common/common-service';
import { Team } from './teams.model';
import { MakeNullishOptional } from 'sequelize/types/utils';
import { InjectModel } from '@nestjs/sequelize';
import { TeamTournamentGroup } from './team-tournamentGroup.module';
import { Op } from 'sequelize';
import { TeamTournament } from './team-tournament.module';
import { PersonService } from '../person/person.service';
import { UsersService } from '../users/users.service';
import { CreateUserDto } from '../users/dto/input/create-user.dto';
import { UserRoles } from '../roles/user-roles.module';
import { User } from '../users/users.model';
import { PlayerService } from '../player/player.service';
import { Person } from '../person/person.model';
import { MessagesService } from '../messages/messages.service';
import { AddUserInputDto } from './dto/input/add-user.input.dto';
import { Club } from '../clubs/clubs.model';

@Injectable()
export class TeamsService extends CommonService<Team> {
  constructor(
    @InjectModel(Team) private teamRepository: typeof Team,
    @Inject(forwardRef(() => PersonService))
    private readonly personService: PersonService,
    private readonly userService: UsersService,
    private readonly playerService: PlayerService,
    private readonly messageService: MessagesService,
  ) {
    super(Team);
  }

  async create(
    data: MakeNullishOptional<Team['_creationAttributes']>,
  ): Promise<Team> {
    try {
      const lastTeam = await this.model.findOne({
        order: [['license', 'DESC']],
      });
      return await this.model.create({
        ...data,
        license: lastTeam.license + 1,
      });
    } catch (e) {
      throw new Error(e);
    }
  }

  async attachGroups(id: number, groups: [number]) {
    const data = [];
    const existingGroups = await TeamTournamentGroup.findAll({
      where: {
        tournamentGroupId: { [Op.in]: groups },
        teamId: id,
      },
      attributes: ['tournamentGroupId'],
    });

    await TeamTournamentGroup.destroy({
      where: {
        tournamentGroupId: { [Op.notIn]: groups },
        teamId: id,
      },
    });

    const newGroups = groups.filter(
      (groupId: TeamTournamentGroup['tournamentGroupId']) => {
        return (
          existingGroups
            .map((group) => group.tournamentGroupId)
            .indexOf(groupId) == -1
        );
      },
    );

    newGroups.forEach((group) => {
      data.push({
        teamId: id,
        tournamentGroupId: group,
      });
    });

    return await TeamTournamentGroup.bulkCreate(data);
  }

  async attachTournament(id: number, tournamentId: number, data?: any) {
    return await TeamTournament.create({
      teamId: id,
      tournamentId: tournamentId,
      ...data,
    });
  }

  async removeTeamFromTournament(id: number) {
    return await TeamTournament.destroy({
      where: { id: id },
    });
  }

  async addUserToTeam(teamId: number, data: AddUserInputDto, authUser: User) {
    let user = await this.userService.findOne({ email: data.email });
    if (!user) {
      const dto = new CreateUserDto();
      dto.name = data.name;
      dto.email = data.email;
      dto.disableEmails = false;
      dto.password = '';
      user = await this.userService.createUser(dto);
    }

    if (user.id) {
      const team = await this.teamRepository.findOne({
        where: {
          id: teamId,
        },
        include: [Club],
      });

      const userRole = await UserRoles.findOne({
        where: {
          userId: user.id,
          roleId: 8,
          teamId: team.id,
        },
      });

      if (userRole) {
        userRole.userRoleApprovedByUserId = authUser.id;
        await userRole.save();
      } else {
        await UserRoles.create({
          userId: user.id,
          roleId: 8,
          teamId: team.id,
          clubId: team.clubId,
          seasonSportId: data.seasonSportId,
          userRoleApprovedByUserId: authUser.id,
        });
      }

      await this.personService.syncUserWithPerson(user.id, data.seasonSportId);
      if (data.number) {
        const player = await this.playerService.findOne({
          include: [
            {
              model: Person,
              where: { userId: user.id },
              required: true,
            },
          ],
        });

        player.jerseyNumber = data.number;
        await player.save();
      }

      if (authUser.id !== user.id) {
        await this.messageService.create({
          typeId: 1,
          toId: user.id,
          userId: 1473,
          subject: 'You are registered as a player.',
          html: `You are registered as a player in MVP on the team <strong>${team.localName}</strong> in the club <strong>${team.club.name}</strong> by <strong>${authUser.name}</strong>.<br /><br />With the MVP App you can see your match schedule, follow your favorites, see live scoring and much more<br /><br />Download it in the App Store or Google Play<br /><br />Sincerely, MVP App`,
        });
      }
    }
    return user;
  }
}
