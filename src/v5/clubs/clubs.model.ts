import {
  BelongsToMany,
  Column,
  DataType,
  HasMany,
  Model,
  Table,
} from 'sequelize-typescript';
import { Team } from '../teams/teams.model';
import { UserRoles } from '../roles/user-roles.module';
import { ClubSeasonSport } from './club_season-sport.model';
import { User } from '../users/users.model';
import { Op } from 'sequelize';
import { ClubVenues } from './club_venue.model';
import { Court } from '../courts/courts.model';
import { CourtPriority } from '../courts/court-priority/court-priority.model';
import { SeasonSport } from '../sports/season-sport/season-sport.model';

@Table({ tableName: 'clubs' })
export class Club extends Model<Club> {
  @Column({
    unique: true,
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  id: number;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  name: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  building: string;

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

  //this should be converted to a regionId and point to a table called Region where we have regions for each organizer
  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  regionId: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  phoneNumber1: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  phoneNumber2: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  email: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  publicNotes: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  internalNotes: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  webAddress: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  shortName: string;

  @Column({
    type: DataType.BOOLEAN,
    allowNull: false,
    defaultValue: false,
  })
  deleted: boolean;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  district: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
    defaultValue: 'active',
  })
  status: string;

  @Column({
    type: DataType.BOOLEAN,
    allowNull: false,
    defaultValue: true,
  })
  isActive: boolean;

  @Column({
    type: DataType.STRING,
    allowNull: false,
    defaultValue: 0,
  })
  calKey: string;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    defaultValue: 0,
  })
  license: number;

  @HasMany(() => ClubSeasonSport)
  clubSeasonSports: ClubSeasonSport[];

  @BelongsToMany(() => SeasonSport, {
    through: { model: () => ClubSeasonSport },
  })
  seasonSports: SeasonSport[];

  @HasMany(() => ClubVenues)
  clubVenues: ClubVenues[];

  @HasMany(() => Team)
  teams: Team[];

  @BelongsToMany(() => User, {
    through: { model: () => UserRoles },
  })
  users: User[];

  @HasMany(() => UserRoles)
  userRoles: UserRoles[];

  @BelongsToMany(() => User, {
    through: {
      model: () => UserRoles,
      scope: { roleId: 1, userRoleApprovedByUserId: { [Op.gt]: 0 } },
    },
  })
  managers: User[];

  @BelongsToMany(() => Court, () => CourtPriority)
  courts: Court[];
}
