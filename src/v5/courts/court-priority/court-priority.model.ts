import {
  Column,
  DataType,
  Model,
  Table,
  ForeignKey,
  BelongsTo,
} from 'sequelize-typescript';
import { Club } from 'src/v5/clubs/clubs.model';
import { Team } from 'src/v5/teams/teams.model';
import { Court } from '../courts.model';

@Table({ tableName: 'court_priority' })
export class CourtPriority extends Model<CourtPriority> {
  @Column({
    unique: true,
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  id: number;

  @ForeignKey(() => Team)
  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  teamId: number;

  @ForeignKey(() => Club)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  clubId: number;

  @ForeignKey(() => Court)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  courtId: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  courtPriorityNumber: number;

  @BelongsTo(() => Court)
  courts: Court[];

  @BelongsTo(() => Club)
  clubs: Club[];

  @BelongsTo(() => Team)
  teams: Team[];
}
