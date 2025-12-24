import {
  Column,
  DataType,
  ForeignKey,
  Model,
  Table,
} from 'sequelize-typescript';
import { SeasonSport } from '../sports/season-sport/season-sport.model';
import { Team } from './teams.model';

@Table({ tableName: 'team_season_sport', timestamps: false })
export class TeamSeasonSport extends Model<TeamSeasonSport> {
  @Column({
    unique: true,
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  id: number;

  @ForeignKey(() => Team)
  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  teamId: number;

  @ForeignKey(() => SeasonSport)
  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  seasonSportId: number;
}
