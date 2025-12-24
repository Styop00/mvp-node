import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Club } from './clubs.model';
import { CreateClubDto } from './dto/create-club.dto';
import { CommonService } from '../../../libs/common/common-service';
import { Op } from 'sequelize';
import { ClubSeasonSport } from './club_season-sport.model';
import { ClubVenues } from './club_venue.model';
import { Venue } from '../venues/venues.model';
import { Court } from '../courts/courts.model';
import { CourtPriority } from '../courts/court-priority/court-priority.model';
import { UsersService } from '../users/users.service';
import { CreateUserDto } from '../users/dto/input/create-user.dto';
import { MessagesService } from '../messages/messages.service';
import { UserSeasonSport } from '../user-season-sports/user-season-sports.model';
import { UserRoles } from '../roles/user-roles.module';
import { User } from '../users/users.model';

@Injectable()
export class ClubsService extends CommonService<Club> {
  constructor(
    @InjectModel(Club) private clubRepository: typeof Club,
    private userService: UsersService,
    private messageService: MessagesService,
  ) {
    super(Club);
  }

  async findAndCountAll(
    conditions?: any,
  ): Promise<{ rows: Club[]; count: number }> {
    try {
      const {
        orderBy,
        orderDirection,
        page,
        limit,
        searchTerm,
        seasonSportId,
        clubIds,
        ...query
      } = conditions;

      let searchConditions: any = {};

      if (clubIds) {
        const clubIdsArray = Array.isArray(clubIds)
          ? clubIds
          : JSON.parse(clubIds);
        if (Array.isArray(clubIdsArray) && clubIdsArray.length > 0) {
          searchConditions.id = { [Op.in]: clubIdsArray };
        }
      }

      if (searchTerm) {
        if (isNaN(searchTerm)) {
          searchConditions = {
            [Op.or]: [
              { name: { [Op.iLike]: `%${searchTerm}%` } },
              { shortName: { [Op.iLike]: `%${searchTerm}%` } },
            ],
          };
        } else {
          searchConditions = {
            license: { [Op.eq]: searchTerm },
          };
        }
      }

      const options: any = {
        where: { ...searchConditions, ...query },
        order: [[orderBy ?? 'id', orderDirection ?? 'ASC']],
        limit: limit ?? 20,
        offset: ((page ?? 1) - 1) * (limit ?? 20),
        distinct: true,
        include: [
          {
            model: ClubSeasonSport,
            where: seasonSportId ? { seasonSportId } : undefined,
            required: !!seasonSportId,
          },
          {
            model: ClubVenues,
          },
          Club.associations.managers,
        ],
      };

      return await this.clubRepository.findAndCountAll(options);
    } catch (e) {
      throw new Error(e);
    }
  }

  /**
   * @param dto
   * @param seasonSportId
   */
  async createClub(dto: CreateClubDto, seasonSportId: number): Promise<Club> {
    const lastClub = await this.clubRepository.findOne({
      order: [['license', 'desc']],
    });
    const license = !lastClub ? 60000000 : ++lastClub.license;
    const club = await this.clubRepository.create({ ...dto, license: license });

    await ClubSeasonSport.create({
      clubId: club.id,
      seasonSportId: seasonSportId,
    });

    return club;
  }

  async getClubWithVenuesAndCourts(clubId: number) {
    const club = await this.clubRepository.findOne({
      where: { id: clubId },
      include: [
        {
          model: ClubVenues,
          include: [
            {
              model: Venue,
              include: [
                {
                  model: Court,
                  include: [
                    {
                      model: CourtPriority,
                      where: { clubId: clubId },
                      order: [['courtPriorityNumber', 'ASC']],
                      required: false,
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    });

    if (!club) {
      return null;
    }

    return club;
  }

  async addClubUser(
    userEmail: string,
    clubId: number,
    seasonSportId: number,
    authUser: User,
  ) {
    const club = await this.model.findOne({
      where: { id: clubId },
    });

    let user = await this.userService.findOne({ email: userEmail });

    if (!user) {
      const dto = new CreateUserDto();
      dto.name = userEmail.split('@')[0];
      dto.email = userEmail;
      dto.disableEmails = false;
      dto.password = '';
      user = await this.userService.createUser(dto);

      await this.messageService.create({
        typeId: 1,
        toId: 0,
        html: `You are invited to MVP by <strong>${authUser.name}</strong> from the association <strong>${club.name}</strong><br /><br />With the MVP App you can see your match schedule, follow your favorites, watch live scoring and much more<br /><br />Download it in the App Store or Google Play<br /><br />With Kind Regards MVP App`,
        email: userEmail,
        userId: 1473,
      });

      await UserSeasonSport.create({
        userId: user.id,
        seasonSportId: seasonSportId,
      });

      await UserRoles.create({
        userId: user.id,
        roleId: 10,
        clubId: clubId,
        seasonSportId: seasonSportId,
        userRoleApprovedByUserId: authUser.id,
      });
    }

    return user;
  }
}
