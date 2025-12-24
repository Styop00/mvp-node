import {
  BelongsTo,
  Column,
  DataType,
  ForeignKey,
  Model,
  Table,
} from 'sequelize-typescript';
import { Coach } from '../coach.model';
import { Team } from 'src/v5/teams/teams.model';

@Table({ tableName: 'coach_history' })
export class CoachHistory extends Model<CoachHistory> {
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
  })
  teamId: number;

  @Column({
    type: DataType.STRING,
  })
  clubName: string;

  @Column({
    type: DataType.STRING,
  })
  tournamentName: string;

  @Column({
    type: DataType.STRING,
  })
  seasonName: string;

  @ForeignKey(() => Coach)
  @Column({
    type: DataType.INTEGER,
  })
  coachId: number;

  @Column({
    type: DataType.INTEGER,
  })
  mvp: number;

  @BelongsTo(() => Coach)
  coach: Coach;

  @BelongsTo(() => Team)
  team: Team;
}
