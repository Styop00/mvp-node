import { CoachEducationLicenseType } from './../coach-education-license-type.model';
import { CreateCoachEducationDto } from './dto/create-coach-education.dto';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { CoachEducation } from './coach-education.model';
import { CommonService } from 'libs/common/common-service';
import { Order } from 'sequelize';
import { EnumCoachEducationModule } from './dto/educationModule.enum';
import { CoachService } from '../coach.service';
import { UsersService } from 'src/v5/users/users.service';
import { UserSeasonSportsService } from 'src/v5/user-season-sports/user-season-sports.service';
import { PersonService } from 'src/v5/person/person.service';
import { Person } from 'src/v5/person/person.model';
import { SeasonsService } from 'src/v5/seasons/seasons.service';
import { CoachLicenseService } from '../coach-license/coach-license.service';
import { MailService } from 'libs/mail/mail.service';

@Injectable()
export class CoachEducationService extends CommonService<CoachEducation> {
  constructor(
    @InjectModel(CoachEducation)
    private coachEducationRepository: typeof CoachEducation,
    private coachService: CoachService,
    private userService: UsersService,
    private userSeasonSportsService: UserSeasonSportsService,
    private personService: PersonService,
    private seasonsService: SeasonsService,
    private coachLicenseService: CoachLicenseService,
    private mailService: MailService,
  ) {
    super(CoachEducation);
  }

  async findAll(
    orderBy: string = 'id',
    orderDirection: 'asc' | 'desc' = 'asc',
  ): Promise<CoachEducation[]> {
    const order: Order = [[orderBy, orderDirection]];

    return await this.coachEducationRepository.findAll({
      order,
    });
  }

  async createEducation(createCoachEducationDto: CreateCoachEducationDto) {
    const {
      educationId,
      module,
      date,
      comment,
      hours,
      coachId,
      seasonSportId,
      coaches,
      licenseB,
      licenseM,
      licenseT,
    } = createCoachEducationDto;

    const coachLevel = this.getCoachLevelFromModule(
      module as EnumCoachEducationModule,
    );

    let coachesNew: Array<any> = [];
    if (!coachId) {
      coachesNew = coaches;
    } else {
      const coach = await this.coachService.findOneCoach({
        id: coachId,
      });

      coachesNew.push({
        email: coach.person.email,
        name: coach.person.name,
        id: coach.id,
      });
    }

    if (coachesNew.length > 0) {
      for (let i = 0; i < coachesNew.length; i++) {
        const coach = coachesNew[i];
        // coachesNew.forEach(async (coach) => {
        const { email, name, id } = coach;

        const emailclean = email.replace(/\\r|\\n|\r|\n/g, '');
        const nameclean = name?.replace(/\\r|\\n|\r|\n/g, '');
        let coachId: number = null;

        if (!id && emailclean.length > 0) {
          const user = await this.userService.findOne({ email: emailclean });
          let coachIdUser: number = null;

          if (!user) {
            const newUser = await this.userService.createUserByAdmin({
              name: nameclean,
              email: emailclean,
            });

            await this.userSeasonSportsService.create({
              userId: newUser.id,
              seasonSportId,
              isActive: true,
            });
            coachIdUser = newUser.id;
          } else {
            coachIdUser = user.id;
          }

          await this.personService.syncUserWithPerson(
            coachIdUser,
            seasonSportId,
            true,
          );

          const newCoach = await this.coachService.findOne({
            include: [
              {
                model: Person,
                where: { email: emailclean },
              },
            ],
          });
          coachId = newCoach.id;
        } else {
          coachId = id;
        }

        if (coachId) {
          let education: any;

          if (!educationId) {
            education = await this.coachEducationRepository.create({
              date,
              module,
              comment,
              hours,
              coachId: coachId,
              deleted: false
            });
          } else {
            education = await this.coachEducationRepository.update(
              {
                date,
                module,
                comment,
                hours,
                
              },
              {
                where: { id: educationId },
              },
            );
          }

          let updateLevel = false;
          if (!educationId) {
            if (coachLevel) {
              const existingCoachLevel = (coach.level || '').toLowerCase();
              if (
                this.shouldUpdateCoachLevel(
                  existingCoachLevel,
                  coachLevel.toLowerCase(),
                )
              ) {
                updateLevel = true;
              }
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

            if (licenseB || licenseM || licenseT) {
              await this.coachService.update(coachId, {
                end: seasonEnd,
              });

              if (licenseM) {
                await this.handleCoachLicense(
                  coachId,
                  1,
                  formattedDate,
                  seasonEnd,
                  education,
                );
              }

              if (licenseB) {
                await this.handleCoachLicense(
                  coachId,
                  2,
                  formattedDate,
                  seasonEnd,
                  education,
                );
              }

              if (licenseT) {
                await this.handleCoachLicense(
                  coachId,
                  3,
                  formattedDate,
                  seasonEnd,
                  education,
                );
              }
            }
            if (updateLevel) {
              try {
                await this.coachService.update(coachId, { level: coachLevel });
              } catch (err) {
                console.log(err);
              }
            }

            await this.mailService.sendMailCongretsCoach(
              emailclean,
              nameclean,
              coachLevel,
              formattedDate,
              seasonEnd,
            );
          }
        }
      }
      return 'success';
    }
  }

  private shouldUpdateCoachLevel(
    existingCoachLevel: string | undefined | null,
    newCoachLevel: string,
  ): boolean {
    if (existingCoachLevel === 'ita') {
      return false;
    }

    if (newCoachLevel === 'ita') {
      return true;
    }

    if (newCoachLevel === 'dimplomtræner') {
      return true;
    }

    if (newCoachLevel === 'a-træner' && existingCoachLevel !== 'diplomtræner') {
      return true;
    }

    if (
      newCoachLevel === 'smart træner 2' &&
      existingCoachLevel !== 'a-træner' &&
      existingCoachLevel !== 'diplomtræner'
    ) {
      return true;
    }

    if (
      newCoachLevel === 'smart træner 1' &&
      existingCoachLevel !== 'a-træner' &&
      existingCoachLevel !== 'diplomtræner' &&
      existingCoachLevel !== 'smart træner 2'
    ) {
      return true;
    }

    return false;
  }

  async handleCoachLicense(
    coachId: number,
    coachLicenseTypeId: number,
    start: string,
    end: string,
    education: any,
  ) {
    const existingCoachLicense = await this.coachLicenseService.findOne({
      where: { coachId: coachId, coachLicenseTypeId: coachLicenseTypeId },
    });
    if (existingCoachLicense) {
      await this.coachLicenseService.update(existingCoachLicense.id, {
        deleted: false,
        end: end,
      });
    } else {
      await this.coachLicenseService.create({
        coachLicenseTypeId: coachLicenseTypeId,
        coachId: coachId,
        start: start,
        end: end,
      });
    }
    const coachEducationLicenseType = await CoachEducationLicenseType.findOne({
      where: { coachEducationId: education.id },
    });

    if (coachEducationLicenseType) {
    } else {
      await CoachEducationLicenseType.create({
        coachEducationId: education.id,
        coachLicenseTypeId: coachLicenseTypeId,
      });
    }
  }

  getCoachLevelFromModule(
    module: EnumCoachEducationModule,
  ): string | undefined {
    switch (module) {
      case EnumCoachEducationModule.A_TRAINER_MODULE_1:
      case EnumCoachEducationModule.A_TRAINER_MODULE_2:
      case EnumCoachEducationModule.A_TRAINER_MODULE_3:
        return 'A-træner';
      case EnumCoachEducationModule.DIPLOMTRAINER:
        return 'Diplomtræner';
      case EnumCoachEducationModule.ITA:
        return 'ITA';
      case EnumCoachEducationModule.NY_SOM_TRAINER_2_TILLÆGSMODUL_2:
      case EnumCoachEducationModule.SMART_TRAINER_2_GRUNDMODUL:
      case EnumCoachEducationModule.SMART_TRAINER_2_TILLÆGSMODUL:
        return 'SMART Træner 2';
      case EnumCoachEducationModule.SMART_TRAINER_1_GRUNDMODUL:
      case EnumCoachEducationModule.SMART_TRAINER_1_TILLÆGSMODUL:
        return 'SMART Træner 1';
      case EnumCoachEducationModule.ANDET:
      case EnumCoachEducationModule.NIVEAU_3_GRUNDMODUL:
      case EnumCoachEducationModule.NIVEAU_3_TILLÆGSMODUL_1:
      case EnumCoachEducationModule.NIVEAU_3_TILLÆGSMODUL_2:
      case EnumCoachEducationModule.NIVEAU_3_TILLÆGSMODUL_3:
      case EnumCoachEducationModule.NIVEAU_3_TILLÆGSMODUL_4:
        return undefined;
      default:
        return undefined;
    }
  }
}
