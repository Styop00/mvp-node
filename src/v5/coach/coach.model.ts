import {
  Column,
  DataType,
  HasMany,
  Model,
  Table,
  BelongsTo,
  ForeignKey,
} from 'sequelize-typescript';
import { CoachHistory } from './coach-history/coach-history.model';
import { CoachEducation } from './coach-education/coach-education.model';
import { Person } from '../person/person.model';
import { CoachLicense } from './coach-license/coach-license.model';

@Table({ tableName: 'coach' })
export class Coach extends Model<Coach> {
  @Column({
    unique: true,
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  id: number;

  @Column({
    type: DataType.INTEGER,
    unique: true,
  })
  license: number;

  @ForeignKey(() => Person)
  @Column({
    type: DataType.INTEGER,
    unique: true,
  })
  personId: number;

  @Column({
    type: DataType.STRING,
  })
  level: string;

  @Column({
    type: DataType.DATEONLY,
  })
  start: string;

  @Column({
    type: DataType.DATEONLY,
  })
  end: string;

  @Column({ type: DataType.INTEGER })
  masterLicense: number;

  @HasMany(() => CoachHistory)
  coachHistories: CoachHistory[];

  @HasMany(() => CoachEducation)
  coachEducation: CoachEducation[];

  @BelongsTo(() => Person)
  person: Person;

  @HasMany(() => CoachLicense)
  coachLicenses: CoachLicense[];
}
