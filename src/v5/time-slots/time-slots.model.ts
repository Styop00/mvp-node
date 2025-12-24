import {
  BelongsTo,
  Column,
  DataType,
  ForeignKey,
  HasMany,
  Model,
  Table,
} from 'sequelize-typescript';
import { Club } from '../clubs/clubs.model';
import { SeasonSport } from '../sports/season-sport/season-sport.model';
import { Court } from '../courts/courts.model';
import { Reservation } from '../reservations/reservations.model';

@Table({ tableName: 'time_slots', timestamps: false })
export class TimeSlot extends Model<TimeSlot> {
  @Column({
    unique: true,
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  id: number;

  @Column({
    type: DataType.DATEONLY,
    allowNull: true,
  })
  date: Date;

  @Column({
    type: DataType.TIME,
    allowNull: true,
  })
  startTime: string;

  @Column({
    type: DataType.TIME,
    allowNull: true,
  })
  endTime: string;

  @Column({
    type: DataType.DATEONLY,
    allowNull: true,
  })
  expiration: Date;

  @ForeignKey(() => Court)
  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  courtId: number;

  @ForeignKey(() => Club)
  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  clubId: number;

  @ForeignKey(() => SeasonSport)
  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  seasonSportId: number;

  @Column({
    type: DataType.BOOLEAN,
    allowNull: false,
    defaultValue: false,
  })
  isDeleted: boolean;

  @BelongsTo(() => Club)
  club: Club;

  @BelongsTo(() => SeasonSport)
  seasonSport: SeasonSport;

  @BelongsTo(() => Court)
  court: Court;

  @HasMany(() => Reservation)
  reservations: Reservation[];
}
