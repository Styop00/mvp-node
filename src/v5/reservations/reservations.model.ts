import {
  BelongsTo,
  Column,
  DataType,
  ForeignKey,
  Model,
  Table,
} from 'sequelize-typescript';
import { Club } from '../clubs/clubs.model';
import { ReservationType } from '../reservation-types/reservation-types.model';
import { TimeSlot } from '../time-slots/time-slots.model';
import { User } from '../users/users.model';
import { Game } from '../games/games.model';
import { Team } from '../teams/teams.model';

@Table({ tableName: 'reservations', timestamps: false })
export class Reservation extends Model<Reservation> {
  @Column({
    unique: true,
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  id: number;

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
    type: DataType.STRING,
    allowNull: true,
  })
  text: string;

  @ForeignKey(() => ReservationType)
  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  typeId: number;

  @ForeignKey(() => TimeSlot)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  timeSlotId: number;

  @ForeignKey(() => Club)
  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  clubId: number;

  @ForeignKey(() => Team)
  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  teamId: number;

  @ForeignKey(() => Game)
  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  gameId: number;

  @ForeignKey(() => User)
  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  userId: number;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  ageGroup: string;

  @Column({
    type: DataType.BOOLEAN,
    allowNull: false,
    defaultValue: false,
  })
  isDeleted: boolean;

  @BelongsTo(() => ReservationType)
  type: ReservationType;

  @BelongsTo(() => TimeSlot)
  timeSlot: TimeSlot;
}
