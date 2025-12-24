import {
  BelongsTo,
  Column,
  DataType,
  ForeignKey,
  Model,
  Table,
} from 'sequelize-typescript';
import { Coach } from '../coach.model';
import { CoachLicenseType } from '../coach-license-type.model';

@Table({ tableName: 'coach_license' })
export class CoachLicense extends Model<CoachLicense> {
  @Column({
    unique: true,
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  id: number;

  @ForeignKey(() => CoachLicenseType)
  @Column({
    type: DataType.INTEGER,
  })
  coachLicenseTypeId: number;

  @Column({
    type: DataType.DATEONLY,
  })
  start: string;

  @Column({
    type: DataType.DATEONLY,
  })
  end: string;

  @Column({
    type: DataType.BOOLEAN,
  })
  deleted: boolean;

  @ForeignKey(() => Coach)
  @Column({
    type: DataType.INTEGER,
  })
  coachId: number;

  @BelongsTo(() => Coach)
  coach: Coach;

  @BelongsTo(() => CoachLicenseType)
  coachLicenseType: CoachLicenseType;
}
