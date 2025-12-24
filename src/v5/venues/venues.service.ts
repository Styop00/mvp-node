import { ClubsService } from '../clubs/clubs.service';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Venue } from './venues.model';
import { CommonService } from 'libs/common/common-service';
import { Op } from 'sequelize';
import { Court } from '../courts/courts.model';
import { ClubVenues } from '../clubs/club_venue.model';
import { Club } from '../clubs/clubs.model';
import { VenueSeasonSport } from './venue_season-sport.module';
import { CreateVenueDto } from './dto/input/create-venue.dto';
import { UpdateVenueDto } from './dto/input/update-venue.dto';
import { CourtsService } from '../courts/courts.service';

@Injectable()
export class VenuesService extends CommonService<Venue> {
  constructor(
    @InjectModel(Venue) private venueRepository: typeof Venue,
    private clubsService: ClubsService,
    private courtsService: CourtsService,
  ) {
    super(Venue);
  }

  async createVenue(
    dto: CreateVenueDto,
    seasonSportId: number,
  ): Promise<Venue> {
    const venue = await this.venueRepository.create({ ...dto });

    await VenueSeasonSport.create({
      venueId: venue.id,
      seasonSportId: seasonSportId,
    });

    return venue;
  }

  async findAndCountAll(
    conditions?: any,
  ): Promise<{ rows: Venue[]; count: number }> {
    try {
      const {
        orderBy,
        orderDirection,
        page,
        limit,
        searchTerm,
        seasonSportId,
        role,
        ...query
      } = conditions;

      let searchConditions: any = {};
      if (searchTerm) {
        searchConditions = {
          [Op.or]: [{ name: { [Op.iLike]: `%${searchTerm}%` } }],
        };
      }
      const options: any = {
        include: [
          { model: Court, order: [['id', 'ASC']] },
          {
            model: ClubVenues,
            include: [
              {
                model: Club,
                order: [['id', 'ASC']],
              },
            ],
          },
          {
            model: VenueSeasonSport,
            where: seasonSportId ? { seasonSportId } : undefined,
            required: !!seasonSportId,
          },
        ],
        where: searchConditions,
        order: [[orderBy ?? 'id', orderDirection ?? 'ASC']],
        limit: limit ?? 20,
        offset: ((page ?? 1) - 1) * (limit ?? 20),
        distinct: true,
      };

      return await this.venueRepository.findAndCountAll(options);
    } catch (e) {
      throw new Error(e);
    }
  }

  async updateVenue(id: number, updateVenueDto: UpdateVenueDto) {
    try {
      const venue = await this.venueRepository.findOne({
        where: { id },
        include: [{ model: ClubVenues }],
      });

      if (!venue) {
        return { message: 'Venue not found' };
      }

      const {
        deletedLicenseNumbers,
        clubLicenseNumbers,
        courtsCreate,
        courtsUpdate,
        deleteCourts,
        ...theothers
      } = updateVenueDto;
      await this.venueRepository.update(theothers, {
        where: { id: venue.id },
      });

      if (clubLicenseNumbers && clubLicenseNumbers.length > 0) {
        for (const clubLicense of clubLicenseNumbers) {
          const club = await this.clubsService.findOne({
            where: { license: clubLicense },
          });

          if (!club) {
            return { message: 'Club not found' };
          }

          const existingAssociation = await ClubVenues.findOne({
            where: { clubId: club.id, venueId: venue.id },
          });

          if (existingAssociation) {
            return { message: 'Club is already associated with this venue.' };
          }

          await ClubVenues.create({
            clubId: club.id,
            venueId: venue.id,
          });
        }
      }

      if (deletedLicenseNumbers && deletedLicenseNumbers.length > 0) {
        for (const license of deletedLicenseNumbers) {
          const club = await this.clubsService.findOne({
            where: { license },
          });

          if (club) {
            const existingAssociation = await ClubVenues.findOne({
              where: { clubId: club.id, venueId: venue.id },
            });

            if (existingAssociation) {
              await existingAssociation.destroy();
            }
          }
        }
      }

      if (courtsCreate && courtsCreate.length > 0) {
        for (const court of courtsCreate) {
          const createCourtDto = {
            ...court.createCourtDto,
            venueId: venue.id,
          };
          await this.courtsService.createCourt(
            createCourtDto,
            court.courtRequirements,
          );
        }
      }

      if (courtsUpdate && courtsUpdate.length > 0) {
        for (const court of courtsUpdate) {
          await this.courtsService.updateCourt(
            court.id,
            court.updateCourtDto,
            court.courtRequirements,
          );
        }
      }

      if (deleteCourts && deleteCourts.length > 0) {
        for (const courtForDel of deleteCourts) {
          const court = await this.courtsService.findOne({
            where: { id: courtForDel.id, venueId: courtForDel.venueId },
          });
          if (court) {
            await court.destroy();
          }
        }
      }

      return { message: 'Success' };
    } catch (error) {
      return { message: `Error updating venue: ${error.message}` };
    }
  }
}
