import {
  BelongsToMany,
  Column,
  DataType,
  HasMany,
  HasOne,
  Model,
  Table,
} from 'sequelize-typescript';
import { Role } from '../roles/roles.model';
import { UserRoles } from '../roles/user-roles.module';
import { ApiProperty } from '@nestjs/swagger';
import { SeasonSport } from '../sports/season-sport/season-sport.model';
import { UserSeasonSport } from '../user-season-sports/user-season-sports.model';
import { Person } from '../person/person.model';
import { Referee } from '../referee/referee.model';
import { Team } from "../teams/teams.model";
import { Player } from "../player/player.model";
import { Club } from "../clubs/clubs.model";

@Table({ tableName: 'users' })
export class User extends Model<User> {
  @ApiProperty({ example: 1, description: 'unique id' })
  @Column({
    unique: true,
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  id: number;

  @ApiProperty({ example: 'user@example.com', description: 'email address' })
  @Column({
    unique: true,
    type: DataType.STRING,
    allowNull: false,
  })
  email: string;

  @ApiProperty({ example: 'password*', description: 'password for login' })
  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  password: string;

  @ApiProperty({ example: 'John', description: 'user full name' })
  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  name: string;

  @ApiProperty({
    example: 'example.jpg/png',
    description: 'user profile photo',
  })
  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  picture: string;

  @Column({
    type: DataType.BOOLEAN,
    defaultValue: false,
  })
  disableEmails: boolean;

  @ApiProperty({ example: 20000, description: 'club license' })
  @Column({
    type: DataType.INTEGER,
    defaultValue: 0,
  })
  license: number;

  @ApiProperty({ example: 'male', description: 'user gender' })
  @Column({
    type: DataType.STRING,
    allowNull: true,
    defaultValue: null,
  })
  gender: string;

  @ApiProperty({ example: 1970, description: 'user birth year' })
  @Column({
    type: DataType.INTEGER,
    allowNull: true,
    defaultValue: null,
  })
  birthYear: number;

  @ApiProperty({ example: '01', description: 'user birth month' })
  @Column({
    type: DataType.INTEGER,
    allowNull: true,
    defaultValue: null,
  })
  birthMonth: number;

  @ApiProperty({ example: '30', description: 'user birth day' })
  @Column({
    type: DataType.INTEGER,
    allowNull: true,
    defaultValue: null,
  })
  birthDay: number;

  @ApiProperty({ example: 'USA', description: 'user nationality' })
  @Column({
    type: DataType.STRING,
    allowNull: true,
    defaultValue: null,
  })
  nationality: string;

  @ApiProperty({ example: '123 Main St', description: 'Primary address line' })
  @Column({
    type: DataType.STRING,
    allowNull: true,
    defaultValue: null,
  })
  addressLine1: string;

  @ApiProperty({ example: 'Apt 4B', description: 'Secondary address line' })
  @Column({
    type: DataType.STRING,
    allowNull: true,
    defaultValue: null,
  })
  addressLine2: string;

  @ApiProperty({ example: '12345', description: 'Postal code' })
  @Column({
    type: DataType.STRING,
    allowNull: true,
    defaultValue: null,
  })
  postalCode: string;

  @ApiProperty({ example: 'New York', description: 'City' })
  @Column({
    type: DataType.STRING,
    allowNull: true,
    defaultValue: null,
  })
  city: string;

  @ApiProperty({ example: 'USA', description: 'Country' })
  @Column({
    type: DataType.STRING,
    allowNull: true,
    defaultValue: null,
  })
  country: string;

  @ApiProperty({ example: '+123456789', description: 'Phone numbers' })
  @Column({
    type: DataType.STRING,
    allowNull: true,
    defaultValue: null,
  })
  phoneNumbers: string;

  @ApiProperty({ example: 'DB123', description: 'Debtor number' })
  @Column({
    type: DataType.STRING,
    allowNull: true,
    defaultValue: null,
  })
  debtorNumber: string;

  @ApiProperty({
    example: '40.712776, -74.005974',
    description: 'Latitude and Longitude coordinates',
  })
  @Column({
    type: DataType.STRING,
    allowNull: true,
    defaultValue: null,
  })
  latlng: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
    defaultValue: null,
  })
  googleAccountId: string;

  @ApiProperty({ example: false, description: 'verification status' })
  @Column({
    type: DataType.BOOLEAN,
    allowNull: true,
    defaultValue: false,
  })
  isVerified: boolean;

  @HasMany(() => UserRoles)
  userRoles: UserRoles[];

  @BelongsToMany(() => Role, {
    through: { model: () => UserRoles },
  })
  roles: Role[];

  @BelongsToMany(() => SeasonSport, {
    through: { model: () => UserSeasonSport, scope: { isActive: true } },
  })
  seasonSports: SeasonSport[];

  @BelongsToMany(() => Team, {
    through: { model: () => UserRoles },
  })
  teams: Team[];

  @BelongsToMany(() => Club, {
    through: { model: () => UserRoles },
  })
  clubs: Club[];

  @HasOne(() => Person)
  person: Person;

  @HasOne(() => Referee)
  referee: Referee;
}
