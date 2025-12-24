import {
  Column,
  DataType,
  Model,
  Table,
  ForeignKey,
  BelongsTo,
  BelongsToMany,
  HasMany,
} from 'sequelize-typescript';
import { CourtRequirements } from 'src/v5/court-requirements/court-requirements.model';
import { Venue } from '../venues/venues.model';
import { CourtUsage } from 'src/v5/courts/court-usage/court-usage.model';
import { CourtPriority } from './court-priority/court-priority.model';

@Table({ tableName: 'courts' })
export class Court extends Model<Court> {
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
  name: string;

  @Column({
    type: DataType.BOOLEAN,
    allowNull: false,
    defaultValue: true,
  })
  inActive: boolean;

  @ForeignKey(() => Venue)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  venueId: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    defaultValue: 0,
  })
  length: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    defaultValue: 0,
  })
  width: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    defaultValue: 0,
  })
  sideSpace: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    defaultValue: 0,
  })
  endSpace: number;

  @Column({
    type: DataType.BOOLEAN,
    allowNull: false,
    defaultValue: false,
  })
  deleted: boolean;

  @ForeignKey(() => Court)
  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  parentId: number;

  @HasMany(() => Court, 'parentId')
  childCourts: Court[];

  @BelongsTo(() => Court, 'parentId')
  parentCourt: Court;

  @HasMany(() => CourtUsage)
  courtUsages: CourtUsage[];

  @BelongsTo(() => Venue)
  venue: Venue;

  @BelongsToMany(() => CourtRequirements, () => CourtUsage)
  requirements: CourtRequirements[];

  @HasMany(() => CourtPriority)
  courtPriorities: CourtPriority[];
}
