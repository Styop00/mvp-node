import {
  BelongsTo,
  Column,
  DataType,
  ForeignKey,
  Model,
  Table,
} from 'sequelize-typescript';
import { Venue } from './venues.model';
import { SeasonSport } from 'src/v5/sports/season-sport/season-sport.model';

@Table({ tableName: 'venue_season_sport', timestamps: false })
export class VenueSeasonSport extends Model<VenueSeasonSport> {
  @Column({
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  id: number;

  @ForeignKey(() => Venue)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  venueId: number;

  @ForeignKey(() => SeasonSport)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  seasonSportId: number;

  @BelongsTo(() => Venue)
  venue: Venue;

  @BelongsTo(() => SeasonSport)
  seasonSport: SeasonSport;
}
