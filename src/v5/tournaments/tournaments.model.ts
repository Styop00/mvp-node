import {
  BelongsTo,
  BelongsToMany,
  Column,
  DataType,
  ForeignKey,
  HasMany,
  Model,
  Table,
} from 'sequelize-typescript';
import { TournamentGroup } from '../tournament-group/tournament-group.model';
import { Region } from '../regions/regions.model';
import { Pool } from '../pools/pools.model';
import { Round } from '../rounds/rounds.model';
import { Team } from '../teams/teams.model';
import { TeamTournament } from '../teams/team-tournament.module';

@Table({ tableName: 'tournaments', timestamps: false })
export class Tournament extends Model<Tournament> {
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
  alias: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  shortName: string;

  @ForeignKey(() => Region)
  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  regionId: number;

  @Column({
    type: DataType.DATEONLY,
    allowNull: true,
  })
  startDate: Date;

  @Column({
    type: DataType.DATEONLY,
    allowNull: true,
  })
  endDate: Date;

  @Column({
    type: DataType.INTEGER,
    defaultValue: 0,
  })
  poolCount: number;

  @Column({
    type: DataType.INTEGER,
    defaultValue: 0,
  })
  standingGroupCount: number;

  @Column({
    type: DataType.INTEGER,
    defaultValue: 0,
  })
  crossPoolGameCount: number;

  @Column({
    type: DataType.INTEGER,
    defaultValue: 0,
  })
  crossStandingGroupGameCount: number;

  @Column({
    type: DataType.INTEGER,
    defaultValue: 0,
  })
  roundType: number;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  information: string;

  @ForeignKey(() => TournamentGroup)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  tournamentGroupId: number;

  @Column({
    type: DataType.INTEGER,
    defaultValue: 0,
  })
  teamCount: number;

  @Column({
    type: DataType.BOOLEAN,
    defaultValue: false,
  })
  deleted: boolean;

  @Column({
    type: DataType.INTEGER,
    defaultValue: 0,
  })
  tournamentProgramId: number;

  @BelongsTo(() => Region)
  region: Region;

  @BelongsTo(() => TournamentGroup)
  tournamentGroup: TournamentGroup;

  @HasMany(() => Pool, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  pools: Pool[];

  @HasMany(() => Round, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  rounds: Round[];

  @BelongsToMany(() => Team, () => TeamTournament)
  teams: Team[];

  @HasMany(() => TeamTournament)
  teamTournaments: TeamTournament[];
}
