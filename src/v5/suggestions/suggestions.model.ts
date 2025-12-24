import {
  BelongsTo,
  Column,
  DataType,
  ForeignKey,
  Model,
  Table,
} from 'sequelize-typescript';
import { Court } from '../courts/courts.model';
import { Game } from '../games/games.model';
import { User } from '../users/users.model';

@Table({ tableName: 'suggestions', timestamps: false })
export class Suggestion extends Model<Suggestion> {
  @Column({
    unique: true,
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  id: number;

  @ForeignKey(() => Game)
  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  gameId: number;

  @Column({
    type: DataType.DATEONLY,
    allowNull: true,
  })
  date: Date;

  @Column({
    type: DataType.TIME,
    allowNull: true,
  })
  time: string;

  @ForeignKey(() => Court)
  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  courtId: number;

  @ForeignKey(() => User)
  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  requestedBy: number;

  @ForeignKey(() => User)
  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  acceptedBy: number;

  @ForeignKey(() => User)
  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  rejectedBy: number;

  @ForeignKey(() => User)
  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  approvedBy: number;

  @Column({
    type: DataType.DATE,
    allowNull: true,
  })
  requestedDate: Date;

  @Column({
    type: DataType.DATE,
    allowNull: true,
  })
  acceptedDate: Date;

  @Column({
    type: DataType.DATE,
    allowNull: true,
  })
  rejectedDate: Date;

  @Column({
    type: DataType.DATE,
    allowNull: true,
  })
  approvedDate: Date;

  @BelongsTo(() => Game)
  game: Game;

  @BelongsTo(() => Court)
  court: Court;

  @BelongsTo(() => User, 'requestedBy')
  requestedByUser: User;

  @BelongsTo(() => User, 'acceptedBy')
  acceptedByUser: User;

  @BelongsTo(() => User, 'rejectedBy')
  rejectedByUser: User;

  @BelongsTo(() => User, 'approvedBy')
  approvedByUser: User;
}
