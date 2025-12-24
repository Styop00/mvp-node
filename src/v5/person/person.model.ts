import {
  Column,
  DataType,
  HasMany,
  Model,
  Table,
  BelongsTo,
  ForeignKey,
  HasOne,
} from 'sequelize-typescript';
import { SeasonSport } from '../sports/season-sport/season-sport.model';
import { User } from '../users/users.model';
import { Coach } from '../coach/coach.model';
import { Player } from '../player/player.model';

@Table({ tableName: 'person' })
export class Person extends Model<Person> {
  @Column({
    unique: true,
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  id: number;

  @Column({
    type: DataType.INTEGER,
  })
  externalId: number;

  @Column({
    unique: true,
    type: DataType.STRING,
  })
  email: string;

  @Column({
    type: DataType.STRING,
  })
  name: string;

  @ForeignKey(() => SeasonSport)
  @Column({
    type: DataType.INTEGER,
  })
  seasonSportId: number;

  @Column({
    type: DataType.BOOLEAN,
  })
  deleted: boolean;

  @ForeignKey(() => User)
  @Column({
    type: DataType.INTEGER,
  })
  userId: number;

  @Column({
    type: DataType.STRING,
  })
  addressLine1: string;

  @Column({
    type: DataType.STRING,
  })
  addressLine2: string;

  @Column({
    type: DataType.STRING,
  })
  postalCode: string;

  @Column({
    type: DataType.STRING,
  })
  city: string;

  @Column({
    type: DataType.STRING,
  })
  country: string;

  @Column({
    type: DataType.STRING,
  })
  phoneNumbers: string;

  @Column({
    type: DataType.BOOLEAN,
    defaultValue: true,
  })
  isActive: boolean;

  @Column({
    type: DataType.STRING,
  })
  latlng: string;

  @Column({
    type: DataType.STRING,
  })
  placeId: string;

  @HasMany(() => Coach)
  coaches: Coach[];

  @BelongsTo(() => User)
  user: User;

  @HasOne(() => Player)
  player: Player;
}
