import {
  BelongsTo,
  Column,
  DataType,
  ForeignKey,
  Model,
  Table,
} from 'sequelize-typescript';
import { Game } from '../games/games.model';

@Table({ tableName: 'conflicts', paranoid: true, updatedAt: false })
export class Conflict extends Model<Conflict> {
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
    allowNull: false,
  })
  gameId: number;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  startTime: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  blockedAssociation: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  blockedTeam: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  gamesToClose: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  gamesOnCourt: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  reservations: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  coaches: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  hasCourt: string;

  @Column({
    type: DataType.BOOLEAN,
    allowNull: false,
    defaultValue: false,
  })
  ignoreAssociations: boolean;

  @Column({
    type: DataType.BOOLEAN,
    allowNull: false,
    defaultValue: false,
  })
  ignoreHome: boolean;

  @Column({
    type: DataType.BOOLEAN,
    allowNull: false,
    defaultValue: false,
  })
  ignoreAway: boolean;

  @BelongsTo(() => Game)
  game: Game;
}
