import {
  BelongsTo,
  Column,
  DataType,
  ForeignKey,
  Model,
  Table,
} from 'sequelize-typescript';
import { Club } from './clubs.model';
import { Venue } from '../venues/venues.model';

@Table({ tableName: 'clubs_venues', timestamps: false })
export class ClubVenues extends Model<ClubVenues> {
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

  @ForeignKey(() => Venue)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  venueId: number;

  @BelongsTo(() => Club)
  club: Club;

  @BelongsTo(() => Venue)
  venue: Venue;
}
