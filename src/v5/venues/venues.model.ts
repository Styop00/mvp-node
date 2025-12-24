import { Column, DataType, HasMany, Model, Table } from 'sequelize-typescript';
import { Court } from '../courts/courts.model';
import { ClubVenues } from '../clubs/club_venue.model';
import { VenueSeasonSport } from './venue_season-sport.module';

@Table({ tableName: 'venues' })
export class Venue extends Model<Venue> {
  @Column({
    unique: true,
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  id: number;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  name: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  addressLine1: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  addressLine2: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  postalCode: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  postalCity: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  country: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  phoneNumber: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  webAddress: string;

  @Column({
    type: DataType.BOOLEAN,
    allowNull: false,
    defaultValue: true,
  })
  inActive: boolean;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  latLng: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  placeId: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  calKey: string;

  @HasMany(() => Court)
  courts: Court[];

  @HasMany(() => ClubVenues)
  clubVenues: ClubVenues[];

  @HasMany(() => VenueSeasonSport)
  venueSeasonSports: VenueSeasonSport[];
}
