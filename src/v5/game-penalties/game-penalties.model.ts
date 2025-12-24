import {
  BelongsTo,
  Column,
  DataType,
  ForeignKey,
  Model,
  Table,
} from 'sequelize-typescript';
import { Game } from '../games/games.model';

@Table({ tableName: 'game_penalties' })
export class GamePenalty extends Model<GamePenalty> {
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
    type: DataType.INTEGER,
    allowNull: true,
  })
  value: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    defaultValue: 1,
  })
  number: number;

  @Column({
    type: DataType.ENUM('home', 'away'),
    allowNull: false,
    defaultValue: 'home',
  })
  side: string;

  @BelongsTo(() => Game)
  game: Game;
}
