import {
  Column,
  DataType,
  Model,
  Table,
  BelongsTo,
  ForeignKey,
} from 'sequelize-typescript';
import { User } from '../users/users.model';

@Table({ tableName: 'referee' })
export class Referee extends Model<Referee> {
  @Column({
    unique: true,
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  id: number;

  @Column({
    unique: true,
    type: DataType.INTEGER,
  })
  license: number;

  @Column({
    type: DataType.BOOLEAN,
  })
  isActive?: boolean;

  @Column({
    type: DataType.INTEGER,
  })
  recalcCoordinates: number;

  @ForeignKey(() => User)
  @Column({
    type: DataType.INTEGER,
  })
  userId: number;

  @BelongsTo(() => User)
  user: User;

  @Column({
    type: DataType.INTEGER,
  })
  prio: number;

  @Column({
    type: DataType.INTEGER,
  })
  prioMax: number;

  @Column({
    type: DataType.BOOLEAN,
  })
  onlyWithBetter: boolean;

  @Column({
    type: DataType.INTEGER,
  })
  maxStarRating: number;

  @Column({
    type: DataType.BOOLEAN,
  })
  mentor: boolean;

  @Column({
    type: DataType.BOOLEAN,
  })
  prospect: boolean;

  @Column({
    type: DataType.BOOLEAN,
  })
  reserve: boolean;

  @Column({
    type: DataType.INTEGER,
    defaultValue: 1,
  })
  showwinMvpMin: number;

  @Column({
    type: DataType.INTEGER,
    defaultValue: 6,
  })
  showwinMvpMax: number;

  @Column({
    type: DataType.INTEGER,
    defaultValue: 100,
  })
  showwinMvpMaxDistance: number;

  @Column({
    type: DataType.INTEGER,
    defaultValue: 1,
  })
  showwinMvpNotifyOnNew: number;

  @Column({
    type: DataType.INTEGER,
  })
  commisionerLevel: number;

  @Column({
    type: DataType.INTEGER,
  })
  evaluatorLevel: number;

  @Column({
    type: DataType.BOOLEAN,
  })
  canThree: boolean;
}
