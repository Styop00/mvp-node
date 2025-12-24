import { CreateRefereeDto } from './dto/create-referee.dto';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { CommonService } from 'libs/common/common-service';
import { Op } from 'sequelize';
import { Referee } from './referee.model';
import { UsersService } from '../users/users.service';
import { PersonService } from '../person/person.service';
import { UserRoles } from '../roles/user-roles.module';
import { User } from '../users/users.model';

@Injectable()
export class RefereeService extends CommonService<Referee> {
  constructor(
    @InjectModel(Referee)
    private refereeRepository: typeof Referee,
    private userService: UsersService,
    private personService: PersonService,
  ) {
    super(Referee);
  }

  async findAllReferees(queryParams: any) {
    const { orderBy, orderDirection, page, limit, searchTerm } = queryParams;

    let personConditions: any = {};
    const refereeConditions: any = {};
    const order = [];

    if (searchTerm) {
      if (!isNaN(Number(searchTerm))) {
        refereeConditions.license = { [Op.eq]: searchTerm };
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
      order.push([Referee.associations.user, orderBy, orderDirection ?? 'ASC']);
    } else {
      order.push([orderBy ?? 'id', orderDirection ?? 'ASC']);
    }

    const options: any = {
      limit: limit ?? 20,
      offset: ((page ?? 1) - 1) * (limit ?? 20),
      where: { ...refereeConditions },
      ...(!!Object.getOwnPropertySymbols(personConditions).length
        ? { subQuery: false }
        : {}),
      order: order,
      distinct: true,
      include: [
        {
          model: User,
          where: {
            ...personConditions,
          },
          required: !!Object.getOwnPropertySymbols(personConditions).length,
        },
      ],
    };

    return await this.refereeRepository.findAndCountAll(options);
  }

  async createRef(createRefereeDto: CreateRefereeDto) {
    const {
      name,
      email,
      seasonSportId,
      refId,
      addressLine1,
      addressLine2,
      city,
      postalCode,
      phoneNumbers,
      country,
      debtorNumber,
    } = createRefereeDto;

    const createUser = async () => {
      return await this.userService.createUserByAdmin({
        name,
        email,
        country,
        city,
        addressLine1,
        addressLine2,
        postalCode,
        debtorNumber,
        phoneNumbers,
      });
    };

    const createReferee = async (userId: number, license: number) => {
      return await this.refereeRepository.create({
        userId,
        license,
        isActive: true,
        prio: createRefereeDto.prio,
        prioMax: createRefereeDto.prioMax,
        maxStarRating: createRefereeDto.maxStarRating,
        mentor: createRefereeDto.mentor,
        prospect: createRefereeDto.prospect,
        onlyWithBetter: createRefereeDto.onlyWithBetter,
        reserve: createRefereeDto.reserve,
        commisionerLevel: createRefereeDto.commisionerLevel,
        evaluatorLevel: createRefereeDto.evaluatorLevel,
        canThree: createRefereeDto.canThree,
      });
    };

    if (refId === undefined) {
      let user = await this.userService.findOne({ email });
      if (!user) {
        user = await createUser();
        await UserRoles.create({
          roleId: 11,
          userId: user.id,
          userRoleApprovedByUserId: 1,
          seasonSportId: seasonSportId as number,
        });

        const userLicense = 50000000 + 2 * user.id;
        await createReferee(user.id, userLicense);
      } else {
        await this.userService.updateUser(
          { id: user.id },
          {
            name,
            email,
            country,
            city,
            addressLine1,
            addressLine2,
            postalCode,
            debtorNumber,
            phoneNumbers,
          },
        );

        const [refereeRole] = await UserRoles.findOrCreate({
          where: {
            seasonSportId,
            userId: user.id,
            roleId: 11,
            userRoleApprovedByUserId: { [Op.gt]: 0 },
          },
          defaults: {
            roleId: 11,
            userId: user.id,
            userRoleApprovedByUserId: 1,
            seasonSportId: seasonSportId as number,
          },
        });

        let existingReferee = await Referee.findOne({
          where: { userId: user.id },
        });
        let userLicense = user.license || 50000000 + 2 * user.id;

        if (!existingReferee) {
          existingReferee = await createReferee(user.id, userLicense);
        } else {
          if (
            !existingReferee.license ||
            existingReferee.license.toString().trim() === '0'
          ) {
            userLicense = 50000000 + 2 * existingReferee.userId;
          }
          await Referee.update(
            {
              ...(userLicense && { license: userLicense }),
              ...this.mapRefereeDto(createRefereeDto),
            },
            { where: { id: existingReferee.id } },
          );
        }
      }
      return 'success';
    }

    const referee = await this.refereeRepository.findOne({
      where: { id: refId },
      include: [{ model: User, required: false }],
    });
    if (!referee) return "Didn't exist with this id referee.";

    const currentLicense = referee?.license?.toString().trim();
    const newLicense =
      !currentLicense || currentLicense === '0'
        ? 50000000 + 2 * referee.userId
        : undefined;

    if (referee && referee.user) {
      await this.refereeRepository.update(
        {
          ...(newLicense ? { license: newLicense } : {}),
          ...this.mapRefereeDto(createRefereeDto),
        },
        { where: { id: referee.id } },
      );

      await this.userService.updateUser(
        { id: referee.user.id },
        {
          name,
          email,
          country,
          city,
          addressLine1,
          addressLine2,
          postalCode,
          debtorNumber,
          phoneNumbers,
        },
      );
      return 'success';
    }
  }

  private mapRefereeDto(createRefereeDto: CreateRefereeDto) {
    return {
      prio: createRefereeDto.prio,
      prioMax: createRefereeDto.prioMax,
      maxStarRating: createRefereeDto.maxStarRating,
      mentor: createRefereeDto.mentor,
      prospect: createRefereeDto.prospect,
      onlyWithBetter: createRefereeDto.onlyWithBetter,
      isActive: createRefereeDto.isActive,
      reserve: createRefereeDto.reserve,
      commisionerLevel: createRefereeDto.commisionerLevel,
      evaluatorLevel: createRefereeDto.evaluatorLevel,
      canThree: createRefereeDto.canThree,
    };
  }
}
