import {
  Column,
  DataType,
  Model,
  Table,
  ForeignKey,
} from 'sequelize-typescript';
import { Court } from '../courts.model';
import { CourtRequirements } from 'src/v5/court-requirements/court-requirements.model';

@Table({ tableName: 'court_usage' })
export class CourtUsage extends Model<CourtUsage> {
  @Column({
    unique: true,
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  id: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    validate: {
      min: 0,
      isInt: true,
    },
  })
  courtUsageCount: number;

  @ForeignKey(() => CourtRequirements)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  courtRequirementId: number;

  @ForeignKey(() => Court)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  courtId: number;
}
