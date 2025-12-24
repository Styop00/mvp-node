import {
  Column,
  DataType,
  Model,
  Table,
  BelongsToMany,
} from 'sequelize-typescript';
import { Court } from '../courts/courts.model';
import { CourtUsage } from 'src/v5/courts/court-usage/court-usage.model';

@Table({ tableName: 'court_requirements', timestamps: false })
export class CourtRequirements extends Model<CourtRequirements> {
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
  courtRequirementName: string;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  seasonSportId: number;

  @BelongsToMany(() => Court, () => CourtUsage)
  courts: Court[];
}
