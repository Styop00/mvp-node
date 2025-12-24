import {
  BelongsTo,
  Column,
  DataType,
  ForeignKey,
  Model,
  Table,
} from 'sequelize-typescript';
import { CoachLicenseType } from './coach-license-type.model';
import { CoachEducation } from './coach-education/coach-education.model';

@Table({
  tableName: 'coach_education_license_type',
  createdAt: false,
  updatedAt: false,
})
export class CoachEducationLicenseType extends Model<CoachEducationLicenseType> {
  @Column({
    unique: true,
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  id: number;

  @ForeignKey(() => CoachEducation)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  coachEducationId: number;

  @ForeignKey(() => CoachLicenseType)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  coachLicenseTypeId: number;

  @BelongsTo(() => CoachEducation)
  coachEducation: CoachEducation;

  @BelongsTo(() => CoachLicenseType)
  coachLicenseType: CoachLicenseType;
}
