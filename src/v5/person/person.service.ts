import { SeasonsService } from '../seasons/seasons.service';
import { Inject, Injectable, forwardRef } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Person } from './person.model';
import { CommonService } from 'libs/common/common-service';
import { Op, Order } from 'sequelize';
import { UsersService } from '../users/users.service';
import { UserRoles } from '../roles/user-roles.module';
import { CoachService } from '../coach/coach.service';
import { PlayerService } from '../player/player.service';
import { SystemService } from '../system/system.service';
import { PlayerLicenseService } from '../player/player-license/player-license.service';
import { UpdatePersonDto } from './dto/update-person.dto';
import { PlayerLicenseDto } from './dto/player-license.dto';

@Injectable()
export class PersonService extends CommonService<Person> {
  constructor(
    @InjectModel(Person)
    private personRepository: typeof Person,
    private usersService: UsersService,
    @Inject(forwardRef(() => CoachService))
    private coachService: CoachService,
    private playerService: PlayerService,
    private seasonsService: SeasonsService,
    private systemService: SystemService,
    private playerLicenseService: PlayerLicenseService,
  ) {
    super(Person);
  }

  async findAll(
    orderBy: string = 'id',
    orderDirection: 'asc' | 'desc' = 'asc',
  ): Promise<Person[]> {
    const order: Order = [[orderBy, orderDirection]];

    return await this.personRepository.findAll({
      order,
    });
  }

  async syncUserWithPerson(
    userId: number,
    seasonSportId: number,
    isCoach?: boolean,
  ) {
    let personId: number;

    let person = await this.personRepository.findOne({
      where: { userId, seasonSportId },
    });
    const user = await this.usersService.findOne({ id: userId });
    const { email, name } = user;

    if (!person) {
      person = await this.personRepository.findOne({
        where: { email },
      });

      if (!person) {
        person = await this.personRepository.create({
          userId,
          email,
          name,
          seasonSportId,
        });

        personId = person.id;
      } else {
        if (!person.userId) {
          await this.personRepository.update(
            { userId },
            { where: { id: person.id } },
          );
        }
        personId = person.id;
      }
    } else {
      personId = person.id;
    }

    const seasonSport = await this.seasonsService.findOne({
      where: { id: seasonSportId },
    });
    const seasonEnd = seasonSport.name.split('/')[1] + '-05-31';

    const startDate = new Date();
    const year = startDate.getFullYear();
    const month = String(startDate.getMonth() + 1).padStart(2, '0');
    const day = String(startDate.getDate()).padStart(2, '0');

    const formattedDate = `${year}-${month}-${day}`;

    let coachAssistant = null,
      coachTeamManager = null,
      coachHead = null,
      player = null;

    const userRoles = await UserRoles.findAll({
      where: {
        seasonSportId,
        userId,
        roleId: {
          [Op.in]: [5, 6, 7, 8, 11],
        },
        teamId: { [Op.gt]: 0 },
        userRoleApprovedByUserId: { [Op.gt]: 0 },
      },
    });

    userRoles.forEach((userRole) => {
      switch (userRole.roleId) {
        case 5:
          coachAssistant = userRole;
          break;
        case 6:
          coachTeamManager = userRole;
          break;
        case 7:
          coachHead = userRole;
          break;
        case 8:
          player = userRole;
          break;
        default:
          break;
      }
    });

    // Coach part

    const existingCoach = await this.coachService.findOne({
      where: { personId },
    });

    if (
      !existingCoach &&
      (coachAssistant || coachTeamManager || coachHead || isCoach)
    ) {
      const lastLicense = await this.systemService.findOne({
        where: { seasonSportId },
      });
      const nextLicense = lastLicense.nextCoachLicense + 1;

      await this.systemService.update(lastLicense.id, {
        nextCoachLicense: nextLicense,
      });

      await this.coachService.create({
        personId,
        license: nextLicense,
        start: formattedDate,
        end: seasonEnd,
      });
    }

    // Player part

    const existingPlayer = await this.playerService.findOne({
      where: { personId },
    });

    let playerId: number;
    if (!existingPlayer && player) {
      const newPlayer = await this.playerService.create({ personId });
      playerId = newPlayer.id;
    } else {
      playerId = existingPlayer.id;
    }

    const playerClubs = await UserRoles.findAll({
      where: {
        seasonSportId,
        userId,
        roleId: 8,
        teamId: { [Op.gt]: 0 },
        userRoleApprovedByUserId: { [Op.gt]: 0 },
      },
    });

    if (playerClubs.length > 0) {
      for (const club of playerClubs) {
        const existingPlayerLicense = await this.playerLicenseService.findOne({
          where: {
            playerId,
            seasonSportId,
          },
        });

        if (!existingPlayerLicense) {
          await this.playerLicenseService.create({
            start: formattedDate,
            end: seasonEnd,
            status: 'afventer',
            clubId: club.clubId,
            seasonSportId,
            playerId,
          });
        }
      }
    }

    return personId;
  }

  async updatePersonAndUserName(personId: number, body: UpdatePersonDto) {
    const person = await this.personRepository.findOne({
      where: { id: personId },
    });

    if (person) {
      await this.personRepository.update(body, { where: { id: personId } });

      if (body.name && person.userId) {
        await this.usersService.updateUser(
          { name: body.name },
          { email: person.email },
        );
      }

      return person;
    } else {
      throw new Error('Person not found');
    }
  }

  async savePlayerLicense(data: PlayerLicenseDto) {
    if (data.userId) {
      await this.syncUserWithPerson(data.userId, data.seasonSportId);
      return await this.playerLicenseService.updateByCondition(
        {
          id: data.licenseId,
        },
        {
          start: data.start,
          end: data.end,
          onContract: Number(data.onContract),
        },
      );
    }
  }
}
