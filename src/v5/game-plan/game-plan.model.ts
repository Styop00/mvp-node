import {
  BelongsTo,
  Column,
  DataType,
  ForeignKey,
  Model,
  Table,
} from 'sequelize-typescript';
import { User } from '../users/users.model';
import { Team } from '../teams/teams.model';
import { Game } from '../games/games.model';

@Table({ tableName: 'game_plan' })
export class GamePlan extends Model<GamePlan> {
  @Column({
    unique: true,
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  id: number;

  @Column({
    type: DataType.INTEGER,
  })
  gameRoleId: number;

  @Column({
    type: DataType.INTEGER,
  })
  statusId: number;

  @Column({
    type: DataType.STRING,
  })
  display: string;

  @ForeignKey(() => User)
  @Column({
    type: DataType.INTEGER,
  })
  userId: number;

  @BelongsTo(() => User)
  user: User;

  @ForeignKey(() => Team)
  @Column({
    type: DataType.INTEGER,
  })
  teamId: number;

  @BelongsTo(() => Team)
  team: Team;

  @ForeignKey(() => Game)
  @Column({
    type: DataType.INTEGER,
  })
  gameId: number;

  @BelongsTo(() => Game)
  game: Game;

  @Column({
    type: DataType.STRING,
  })
  responsibleType: string;

  @Column({
    type: DataType.INTEGER,
  })
  responsibleId: number;

  @Column({
    type: DataType.INTEGER,
  })
  responsibleAcceptedById: number;

  @Column({
    type: DataType.DATEONLY,
  })
  responsibleAcceptedTimeStamp: string;

  @Column({
    type: DataType.INTEGER,
  })
  assignedToId: number;

  @Column({
    type: DataType.INTEGER,
  })
  assignedAcceptedById: number;

  @Column({
    type: DataType.DATEONLY,
  })
  assignedAcceptedTimeStamp: string;

  @Column({
    type: DataType.INTEGER,
  })
  fee: number;

  @Column({
    type: DataType.INTEGER,
  })
  ferryFee: number;

  @Column({
    type: DataType.INTEGER,
  })
  foodFee: number;

  @Column({
    type: DataType.INTEGER,
  })
  gameFee: number;

  @Column({
    type: DataType.INTEGER,
  })
  drivingFee: number;

  @Column({
    type: DataType.INTEGER,
  })
  feeChangedBy: number;

  @Column({
    type: DataType.INTEGER,
  })
  originalFee: number;

  @Column({
    type: DataType.INTEGER,
  })
  feeApproved: number;

  @Column({
    type: DataType.INTEGER,
  })
  feeFinal: number;

  @Column({
    type: DataType.STRING,
  })
  feeComment: string;

  @Column({
    type: DataType.DATE,
  })
  feeApprovedByRefTimeStamp: string;

  @Column({
    type: DataType.INTEGER,
  })
  feeApprovedByFinal: number;

  @Column({
    type: DataType.INTEGER,
  })
  feeRef: number;
}
