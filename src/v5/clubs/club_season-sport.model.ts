import {
  BelongsTo,
  Column,
  DataType,
  ForeignKey,
  Model,
  Table,
} from 'sequelize-typescript';
import { Club } from './clubs.model';
import { SeasonSport } from 'src/v5/sports/season-sport/season-sport.model';

@Table({ tableName: 'clubs_season_sport', timestamps: false })
export class ClubSeasonSport extends Model<ClubSeasonSport> {
  @Column({
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  id: number;

  @ForeignKey(() => Club)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  clubId: number;

  @ForeignKey(() => SeasonSport)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  seasonSportId: number;

  @BelongsTo(() => Club)
  club: Club;

  @BelongsTo(() => SeasonSport)
  seasonSport: SeasonSport;
}
