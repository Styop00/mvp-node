import {
  BelongsTo,
  Column,
  DataType,
  ForeignKey,
  Model,
  Table,
} from 'sequelize-typescript';
import { Game } from '../games/games.model';
import { User } from '../users/users.model';

@Table({ tableName: 'game_notes', timestamps: false })
export class GameNote extends Model<GameNote> {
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

  @ForeignKey(() => User)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  userId: number;

  @Column({
    type: DataType.TEXT('long'),
    allowNull: false,
  })
  text: string;

  @BelongsTo(() => Game)
  game: Game;

  @BelongsTo(() => User)
  user: User;
}
