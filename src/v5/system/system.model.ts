import {
  BelongsTo,
  Column,
  DataType,
  ForeignKey,
  Model,
  Table,
} from 'sequelize-typescript';
import { SeasonSport } from '../sports/season-sport/season-sport.model';

@Table({ tableName: 'system', timestamps: false })
export class System extends Model<System> {
  @Column({
    unique: true,
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  id: number;

  @ForeignKey(() => SeasonSport)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  seasonSportId: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  nextCoachLicense: number;

  @BelongsTo(() => SeasonSport)
  seasonSport: SeasonSport;
}
