import {
  BelongsTo,
  Column,
  DataType,
  ForeignKey,
  Model,
  Table,
} from 'sequelize-typescript';
import { Team } from './teams.model';
import { Tournament } from '../tournaments/tournaments.model';
import { Pool } from '../pools/pools.model';
import { GameDraft } from '../game-draft/game-draft.model';

@Table({ tableName: 'team_tournament', timestamps: false })
export class TeamTournament extends Model<TeamTournament> {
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

  @ForeignKey(() => Tournament)
  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  tournamentId: number;

  @ForeignKey(() => Pool)
  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  poolId: number;

  @ForeignKey(() => GameDraft)
  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  poolKey: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  startPoints: number;

  @Column({
    type: DataType.BOOLEAN,
    defaultValue: false,
  })
  isDeleted: boolean;

  @BelongsTo(() => Team)
  team: Team;

  @BelongsTo(() => Pool)
  pool: Pool;

  @BelongsTo(() => Tournament)
  tournament: Tournament;
}
