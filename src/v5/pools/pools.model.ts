import {
  BelongsTo,
  Column,
  DataType,
  ForeignKey,
  Model,
  Table,
} from 'sequelize-typescript';
import { Tournament } from '../tournaments/tournaments.model';

@Table({ tableName: 'pools', timestamps: false })
export class Pool extends Model<Pool> {
  @Column({
    unique: true,
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  id: number;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  name: string;

  @ForeignKey(() => Tournament)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  tournamentId: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  gamesBetween: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  teamsCount: number;

  @Column({
    type: DataType.BOOLEAN,
    allowNull: false,
  })
  deleted: boolean;

  @BelongsTo(() => Tournament)
  tournament: Tournament[];
}
