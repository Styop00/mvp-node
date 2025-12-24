import {
  BelongsTo,
  Column,
  DataType,
  ForeignKey,
  HasMany,
  Model,
  Table,
} from 'sequelize-typescript';
import { Coach } from '../coach.model';
import { CoachEducationLicenseType } from '../coach-education-license-type.model';

@Table({ tableName: 'coach_education' })
export class CoachEducation extends Model<CoachEducation> {
  @Column({
    unique: true,
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  id: number;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  module: string;

  @Column({
    type: DataType.DATEONLY,
    allowNull: true,
  })
  date: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  comment: string;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  hours: number;

  @ForeignKey(() => Coach)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  coachId: number;

  @Column({
    type: DataType.INTEGER,
  })
  mvp: number;

  @Column({
    type: DataType.BOOLEAN,
  })
  deleted: boolean;

  @BelongsTo(() => Coach)
  coach: Coach;

  @HasMany(() => CoachEducationLicenseType)
  coachEducationLicenseTypes: CoachEducationLicenseType[];
}
