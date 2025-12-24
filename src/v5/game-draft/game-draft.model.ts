import {
  BelongsTo,
  Column,
  DataType,
  ForeignKey,
  Model,
  Table,
} from 'sequelize-typescript';
import { Tournament } from '../tournaments/tournaments.model';
import { Pool } from '../pools/pools.model';
import { Round } from '../rounds/rounds.model';
import { TeamTournament } from '../teams/team-tournament.module';

@Table({ tableName: 'game_drafts', timestamps: false })
export class GameDraft extends Model<GameDraft> {
  @Column({
    unique: true,
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  id: number;

  @ForeignKey(() => Round)
  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  roundId: number;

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

  @Column({
    type: DataType.DATEONLY,
    allowNull: true,
  })
  termDate: Date;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  homeKey: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  awayKey: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  roundNumber: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
    defaultValue: 0,
  })
  poolIdCrossMaster: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
    defaultValue: 0,
  })
  poolIdCrossSlave: number;

  @Column({
    type: DataType.BOOLEAN,
    allowNull: true,
    defaultValue: false,
  })
  switchOptimized: boolean;

  @BelongsTo(() => Tournament)
  tournament: Tournament;

  @BelongsTo(() => Pool)
  pool: Pool;

  @BelongsTo(() => Round)
  round: Round;

  @BelongsTo(() => TeamTournament, {
    foreignKey: 'homeKey',
    targetKey: 'poolKey',
    as: 'homeTeamTournament',
  })
  homeTeamTournament: TeamTournament;

  @BelongsTo(() => TeamTournament, {
    foreignKey: 'awayKey',
    targetKey: 'poolKey',
    as: 'guestTeamTournament',
  })
  guestTeamTournament: TeamTournament;
}
