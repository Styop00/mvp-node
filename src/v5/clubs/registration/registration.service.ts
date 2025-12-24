import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { CommonService } from 'libs/common/common-service';
import { Registration } from './registration.model';
import { Op, Transaction, WhereOptions } from 'sequelize';
import { Club } from '../clubs.model';
import { UpdateRegistrationDto } from './dto/update-registration.dto';

@Injectable()
export class RegistrationService extends CommonService<Registration> {
  constructor(
    @InjectModel(Registration)
    private registrationRepository: typeof Registration,
  ) {
    super(Registration);
  }

  async findAndCountAll(
    conditions?: any,
  ): Promise<{ rows: Registration[]; count: number }> {
    try {
      const {
        orderBy,
        orderDirection,
        page,
        limit,
        searchTerm,
        role,
        tournamentGroupId,

        ...query
      } = conditions;

      let searchConditions: any = {};

      if (tournamentGroupId) {
        searchConditions.tournamentGroupId = tournamentGroupId;
      }

      if (searchTerm) {
        searchConditions = {
          [Op.or]: [{ name: { [Op.iLike]: `%${searchTerm}%` } }],
        };
      }
      const options: any = {
        attributes: { exclude: ['password'] },
        where: searchConditions,
        order: [[orderBy ?? 'id', orderDirection ?? 'ASC']],
        limit: limit ?? 20,
        offset: ((page ?? 1) - 1) * (limit ?? 20),
        distinct: true,
        include: [Club],
      };

      return await this.registrationRepository.findAndCountAll(options);
    } catch (e) {
      throw new Error(e);
    }
  }

  async saveRegistration(createRegistrationDto: UpdateRegistrationDto) {
    const { clubId, tournamentGroupId, level, count } = createRegistrationDto;

    const options: WhereOptions = {
      clubId,
      tournamentGroupId,
      level,
    };

    try {
      const existingRegistration = await this.registrationRepository.findOne({
        where: options,
      });

      if (existingRegistration) {
        if (existingRegistration.count !== count) {
          existingRegistration.count = count;
          return await existingRegistration.save();
        } else {
          return 'Registration already';
        }
      } else {
        return await this.registrationRepository.create({
          clubId,
          tournamentGroupId,
          level,
          count,
        });
      }
    } catch (error) {
      console.error('Error saving registration:', error);
      throw new Error(
        'Registration could not be saved. Please check the data.',
      );
    }
  }

  async saveBulkRegistration(
    bulkRegistrationDto: UpdateRegistrationDto[],
  ): Promise<any[]> {
    const results = [];

    try {
      for (const createRegistrationDto of bulkRegistrationDto) {
        const { clubId, tournamentGroupId, level, count } =
          createRegistrationDto;

        const options: WhereOptions = {
          clubId,
          tournamentGroupId,
          level,
        };

        const existingRegistration = await this.registrationRepository.findOne({
          where: options,
        });

        if (existingRegistration) {
          if (existingRegistration.count === count) {
            results.push({
              success: false,
              message: 'Registration already exists with the same count.',
              level,
            });
          } else if (count === 0 || count === null) {
            if (existingRegistration.count === count) {
              results.push({
                success: true,
                message: 'Registration already exists, and does not change.',

                level,
              });
            } else {
              existingRegistration.count = null;
              await existingRegistration.save();
              results.push({
                success: true,
                message: 'Registration updated (count set to null)',
                level,
              });
            }
          } else if (
            (existingRegistration.count === 0 ||
              existingRegistration.count === null) &&
            count > 0
          ) {
            existingRegistration.count = count;
            await existingRegistration.save();
            results.push({
              success: true,
              message: 'Registration created',
              level,
            });
          } else if (count > 0) {
            existingRegistration.count = count;
            await existingRegistration.save();
            results.push({
              success: true,
              message: 'Registration updated',
              level,
            });
          }
        } else {
          if (count > 0) {
            await this.registrationRepository.create({
              clubId,
              tournamentGroupId,
              level,
              count,
            });

            results.push({
              success: true,
              message: 'Registration created',
              level,
            });
          } else {
            results.push({
              success: false,
              message: 'No registration created because count is 0 or null.',

              level,
            });
          }
        }
      }
      return results;
    } catch (error) {
      throw new Error('Error processing registrations');
    }
  }
}
