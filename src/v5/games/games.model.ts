import {
  BelongsTo,
  Column,
  DataType,
  ForeignKey,
  HasOne,
  Model,
  Table,
  HasMany,
} from 'sequelize-typescript';
import { Tournament } from '../tournaments/tournaments.model';
import { Pool } from '../pools/pools.model';
import { TournamentGroup } from '../tournament-group/tournament-group.model';
import { Round } from '../rounds/rounds.model';
import { Team } from '../teams/teams.model';
import { Court } from '../courts/courts.model';
import { Club } from '../clubs/clubs.model';
import { Conflict } from '../conflicts/conflicts.model';
import { Suggestion } from '../suggestions/suggestions.model';
import { GamePlan } from '../game-plan/game-plan.model';
import { Message } from '../messages/messages.model';
import { GamePenalty } from '../game-penalties/game-penalties.model';
import { GameNote } from '../game-notes/game-notes.model';

@Table({ tableName: 'games' })
export class Game extends Model<Game> {
  @Column({
    unique: true,
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  id: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  number: number;

  @Column({
    type: DataType.DATEONLY,
    allowNull: true,
  })
  date: Date;

  @Column({
    type: DataType.TIME,
    allowNull: true,
  })
  time: string;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  statusId: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  pointsHome: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  pointsAway: number;

  @ForeignKey(() => Court)
  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  courtId: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  teamIdWinner: number;

  @ForeignKey(() => Team)
  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  teamIdHome: number;

  @ForeignKey(() => Team)
  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  teamIdAway: number;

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

  @ForeignKey(() => TournamentGroup)
  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  groupId: number;

  @ForeignKey(() => Round)
  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  roundId: number;

  @Column({
    type: DataType.BOOLEAN,
    allowNull: false,
    defaultValue: false,
  })
  isDeleted: boolean;

  @Column({
    type: DataType.DATEONLY,
    allowNull: true,
  })
  lastOfficialDate: Date;

  @Column({
    type: DataType.TIME,
    allowNull: true,
  })
  lastOfficialTime: string;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  lastOfficialCourtId: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  seasonSportId: number;

  @Column({
    type: DataType.DATEONLY,
    allowNull: true,
  })
  originalTermDate: Date;

  @Column({
    type: DataType.BOOLEAN,
    allowNull: false,
    defaultValue: false,
  })
  isLocked: boolean;

  @Column({
    type: DataType.BOOLEAN,
    allowNull: false,
    defaultValue: false,
  })
  forceNextUpdate: boolean;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  originalHomeTeamId: number;

  @ForeignKey(() => Club)
  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  organizerClubId: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  organizerTeamId: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  pinCode: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  statsCalculated: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  starRating: number;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  titlePrefix: string;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  penaltyStatusId: number;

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
  draftId: number;

  @Column({
    type: DataType.BOOLEAN,
    allowNull: true,
  })
  autoTime: boolean;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  poolPointsFixedHome: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  poolPointsFixedAway: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  poolBonusFixedHome: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  poolBonusFixedAway: number;

  @BelongsTo(() => Tournament)
  tournament: Tournament;

  @BelongsTo(() => Pool)
  pool: Pool;

  @BelongsTo(() => Round)
  round: Round;

  @BelongsTo(() => TournamentGroup)
  tournamentGroup: TournamentGroup;

  @BelongsTo(() => Team, 'teamIdHome')
  homeTeam: Team;

  @BelongsTo(() => Team, 'teamIdAway')
  guestTeam: Team;

  @BelongsTo(() => Club)
  club: Club;

  @BelongsTo(() => Court)
  court: Court;

  @HasOne(() => Conflict)
  conflict: Conflict;

  @HasOne(() => Suggestion, {
    scope: {
      rejectedBy: null,
    },
  })
  suggestion: Suggestion;

  @HasMany(() => GamePlan)
  gamePlans: GamePlan[];

  @HasMany(() => Message, { foreignKey: 'toId' })
  messages: Message[];

  @HasMany(() => GamePenalty)
  penalties: GamePenalty[];

  @HasMany(() => GameNote)
  notes: GameNote[];
}
