import {
  Column,
  DataType,
  ForeignKey,
  Model,
  Table,
} from 'sequelize-typescript';
import { User } from '../users/users.model';
import { SeasonSport } from '../sports/season-sport/season-sport.model';

@Table({ tableName: 'user_season_sports', timestamps: false })
export class UserSeasonSport extends Model<UserSeasonSport> {
  @Column({
    unique: true,
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  id: number;

  @Column({
    type: DataType.BOOLEAN,
    defaultValue: true,
  })
  isActive: boolean;

  @ForeignKey(() => SeasonSport)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  seasonSportId: number;

  @ForeignKey(() => User)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  userId: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  sessionId: number;
}
