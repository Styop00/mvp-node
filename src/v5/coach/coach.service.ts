import { forwardRef, Inject, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Coach } from './coach.model';
import { CommonService } from 'libs/common/common-service';
import { Op } from 'sequelize';
import { UsersService } from '../users/users.service';
import { PersonService } from '../person/person.service';
import { Person } from '../person/person.model';
import { CoachEducation } from './coach-education/coach-education.model';
import { User } from '../users/users.model';
import { UserRoles } from '../roles/user-roles.module';
import { Team } from '../teams/teams.model';
import { TournamentGroup } from '../tournament-group/tournament-group.model';
import { Club } from '../clubs/clubs.model';
import { TournamentGroupService } from '../tournament-group/tournament-group.service';
import { TeamsService } from '../teams/teams.service';
import { CoachHistory } from './coach-history/coach-history.model';
import { CoachInfoDto } from './dto/coach-info.dto';
import { CoachLicenseService } from './coach-license/coach-license.service';
import { MailService } from 'libs/mail/mail.service';

@Injectable()
export class CoachService extends CommonService<Coach> {
  constructor(
    @InjectModel(Coach)
    private coachRepository: typeof Coach,
    private userService: UsersService,
    @Inject(forwardRef(() => PersonService))
    private personService: PersonService,
    @Inject(forwardRef(() => TournamentGroupService))
    private tournamentGroupService: TournamentGroupService,
    private teamsService: TeamsService,
    private coachLicenseService: CoachLicenseService,
    private mailService: MailService,
  ) {
    super(Coach);
  }
  async findAllCoachesByFiltersOrWithout(queryParams: any) {
    const {
      orderBy,
      orderDirection,
      page,
      limit,
      searchTerm,
      tournamentGroupId,
      ageGroup,
    } = queryParams;

    let personConditions: any = {};
    const coachConditions: any = {};
    const order = [];
    let coachIds: any = [];

    if (tournamentGroupId || ageGroup) {
      let teamIds: number[] = [];

      if (tournamentGroupId) {
        const tournamentGroup = await this.tournamentGroupService.findOne({
          where: { id: tournamentGroupId },
          include: [Team],
        });

        const teamsByTournamentGroup = tournamentGroup.teams.map(
          (team) => team.id,
        );
        teamIds = [...new Set(teamsByTournamentGroup)];
      }

      if (ageGroup) {
        const teamsByAgeGroup = await this.teamsService.findAll({
          where: { ageGroup },
        });

        if (teamsByAgeGroup.length === 0) {
          return { count: 0, rows: [] };
        }

        const teamsByAgeGroupIds = teamsByAgeGroup.map((team) => team.id);
        teamIds = tournamentGroupId
          ? teamIds.filter((id) => teamsByAgeGroupIds.includes(id))
          : teamsByAgeGroupIds;
      }

      if (teamIds.length === 0) {
        return { count: 0, rows: [] };
      }

      const userRoles = await UserRoles.findAll({
        where: {
          roleId: { [Op.in]: [5, 6] },
          teamId: {
            [Op.in]: teamIds,
          },
        },
      });

      coachIds = [...new Set(userRoles.map((userRole) => userRole.userId))];

      if (coachIds.length === 0) {
        return { count: 0, rows: [] };
      }
    }

    if (searchTerm) {
      if (!isNaN(Number(searchTerm))) {
        coachConditions.license = { [Op.eq]: searchTerm };
      } else {
        personConditions = {
          [Op.or]: [
            { name: { [Op.iLike]: `%${searchTerm}%` } },
            { email: { [Op.iLike]: `%${searchTerm}%` } },
          ],
        };
      }
    }

    if (orderBy === 'email' || orderBy === 'name') {
      order.push([Coach.associations.person, orderBy, orderDirection ?? 'ASC']);
    } else {
      order.push([orderBy ?? 'id', orderDirection ?? 'ASC']);
    }

    const options: any = {
      limit: limit ?? 20,
      offset: ((page ?? 1) - 1) * (limit ?? 20),
      where: { ...coachConditions },
      ...(!!(
        coachIds.length || Object.getOwnPropertySymbols(personConditions).length
      )
        ? { subQuery: false }
        : {}),
      order: order,
      distinct: true,
      include: [
        {
          model: Person,
          where: {
            ...(coachIds.length && { userId: { [Op.in]: coachIds } }),
            ...personConditions,
          },
          required: !!(
            coachIds.length ||
            Object.getOwnPropertySymbols(personConditions).length
          ),
          include: [
            {
              model: User,
              include: [
                {
                  model: UserRoles,
                  where: {
                    teamId: { [Op.ne]: 0 },
                  },
                  required: false,
                  include: [
                    {
                      model: Team,
                      include: [TournamentGroup, Club],
                      where: { deleted: false },
                      required: false,
                    },
                  ],
                },
              ],
            },
          ],
        },
        { model: CoachEducation },
        { model: CoachHistory },
      ],
    };

    return await this.coachRepository.findAndCountAll(options);
  }

  async createCoach(createCoachByNameEmailDto: {
    name: string;
    email: string;
    seasonSportId: number;
  }) {
    const { name, email, seasonSportId } = createCoachByNameEmailDto;
    let user = await this.userService.findOne({ email });

    if (!user) {
      user = await this.userService.createUserByAdmin({ name, email });
    }

    return await this.personService.syncUserWithPerson(
      user.id,
      seasonSportId,
      true,
    );
  }

  async findOneCoach({ id }: { id: number }) {
    return this.coachRepository.findOne({
      where: { id },
      include: [Person],
    });
  }

  async coachInfo(coachInfo: CoachInfoDto) {
    const {
      level,
      start,
      end,
      startm,
      endm,
      startb,
      endb,
      startt,
      endt,
      children,
      coachId,
    } = coachInfo;

    if (!coachId) {
      throw new Error('coachId is required but was not provided.');
    }

    const coach = await this.coachRepository.findOne({
      where: { id: coachId },
      include: [Person],
    });

    const formatDate = (date: string | null): string | null => {
      if (!date || !date.includes('-')) return null;
      const [day, month, year] = date.split('-');
      return `${day}-${month}-${year}`;
    };

    const licenseStart = formatDate(start);
    const licenseEnd = formatDate(end);

    if (coach) {
      await this.coachRepository.update(
        {
          ...(level?.length ? { level } : {}),
          start: licenseStart,
          end: licenseEnd,
          masterLicense: null,
        },
        { where: { id: coachId } },
      );
    }

    const updateOrCreateLicense = async (
      typeId: number,
      start: string | null,
      end: string | null,
    ) => {
      const formattedStart = formatDate(start);
      const formattedEnd = formatDate(end);

      const coachLicense = await this.coachLicenseService.findOne({
        where: { coachId, coachLicenseTypeId: typeId },
      });

      if (formattedStart && formattedEnd) {
        if (coachLicense?.id) {
          await this.coachLicenseService.update(coachLicense.id, {
            deleted: false,
            start: formattedStart,
            end: formattedEnd,
          });
        } else {
          await this.coachLicenseService.create({
            coachLicenseTypeId: typeId,
            coachId,
            start: formattedStart,
            end: formattedEnd,
          });
        }
        await this.mailService.sendMailCongretsCoach(
          coach.person.email,
          coach.person.name,
          coach.level,
          coachLicense.start,
          coachLicense.end,
        );
      } else if (coachLicense?.id) {
        await this.coachLicenseService.update(coachLicense.id, {
          deleted: true,
        });
      }
    };

    await updateOrCreateLicense(1, startm, endm);
    await updateOrCreateLicense(2, startb, endb);
    await updateOrCreateLicense(3, startt, endt);

    const failedChildren = [];

    if (children) {
      const childrenArray = children.split(',');
      for (let i = 0; i < childrenArray.length; i++) {
        const child = childrenArray[i].trim();
        if (!isNaN(Number(child))) {
          const existingChild = await this.coachRepository.findOne({
            where: { license: child },
          });
          if (existingChild) {
            await this.coachRepository.update(
              { masterLicense: coach.license },
              { where: { id: existingChild.id } },
            );
          } else {
            failedChildren.push(child);
          }
        } else {
          failedChildren.push(child);
        }
      }
    }

    await this.mailService.sendMailCongretsCoach(
      coach.person.email,
      coach.person.name,
      coach.level,
      coach.start,
      coach.end,
    );
    return failedChildren
      ? { message: 'success', failedChildren }
      : { message: 'success' };
  }
}
