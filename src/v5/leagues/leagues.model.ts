import {
  BelongsTo,
  Column,
  DataType, ForeignKey,
  Model,
  Table
} from "sequelize-typescript";
import { Organizer } from '../organizers/organizers.model';
import { Club } from "../clubs/clubs.model";

@Table({ tableName: 'leagues', timestamps: false })
export class League extends Model<League> {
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
  name: string;

  @Column({
    type: DataType.DATEONLY,
    allowNull: false,
  })
  startDate: string;

  @Column({
    type: DataType.DATEONLY,
    allowNull: false,
  })
  endDate: string;

  @ForeignKey(() => Club)
  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  clubId: number;

  @Column({
    type: DataType.BOOLEAN,
    allowNull: false,
    defaultValue: false,
  })
  deleted: boolean;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  seasonSportId: number;

  @Column({
    type: DataType.BOOLEAN,
    allowNull: false,
    defaultValue: true,
  })
  isActive: boolean;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  userId: number;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  information: string;

  @ForeignKey(() => Organizer)
  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  organizerId: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  sportId: number;

  @BelongsTo(() => Organizer)
  organizer: Organizer;

  @BelongsTo(() => Club)
  club: Club;
}
