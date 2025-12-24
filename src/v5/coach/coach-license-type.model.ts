import {
  BelongsTo,
  Column,
  DataType,
  ForeignKey,
  HasMany,
  Model,
  Table,
} from 'sequelize-typescript';
import { SeasonSport } from '../sports/season-sport/season-sport.model';
import { CoachLicense } from './coach-license/coach-license.model';

@Table({ tableName: 'coach_license-type', createdAt: false, updatedAt: false })
export class CoachLicenseType extends Model<CoachLicenseType> {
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
  licenseTypeText: string;

  @Column({
    type: DataType.BOOLEAN,
    allowNull: false,
  })
  deleted: boolean;

  @ForeignKey(() => SeasonSport)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  seasonSportId: number;

  @HasMany(() => CoachLicense)
  coachLicenses: CoachLicense[];
}
