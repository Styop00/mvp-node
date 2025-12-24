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
import { League } from '../leagues/leagues.model';
import { TournamentConfig } from '../tournament-configs/tournament-configs.model';
import { Team } from '../teams/teams.model';
import { TeamTournamentGroup } from '../teams/team-tournamentGroup.module';
import { Registration } from '../clubs/registration/registration.model';
import { Game } from '../games/games.model';
import { Tournament } from '../tournaments/tournaments.model';

@Table({ tableName: 'tournament_groups' })
export class TournamentGroup extends Model<TournamentGroup> {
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
    type: DataType.STRING,
    allowNull: true,
  })
  shortName: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  gender: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  ageGroup: string;

  @Column({
    type: DataType.BOOLEAN,
    defaultValue: false,
  })
  hideFromRankings: boolean;

  @Column({
    type: DataType.BOOLEAN,
    defaultValue: false,
  })
  allowMentorProspect: boolean;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  starRating: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  scoreSheetTypeId: number;

  @Column({
    type: DataType.BOOLEAN,
    defaultValue: true,
  })
  isActive: boolean;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  minTeams: number; //todo check

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  maxTeams: number; //todo check

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  regionId: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  registrationFee: number; //todo check

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  information: string;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  tournamentTypeId: number; //todo check

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  tournamentStructureId: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  tournamentRegistrationTypeId: number;

  @Column({
    type: DataType.DATE,
    allowNull: true,
  })
  startDate: Date;

  @Column({
    type: DataType.DATE,
    allowNull: true,
  })
  endDate: Date;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  refNominationId: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  officialsTypeId: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  levels: number;

  @Column({
    type: DataType.INTEGER,
    defaultValue: 0,
  })
  setGameStrategyId: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  movingStrategyId: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  playerLicenseTypeId: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  penaltyTypeId: number;

  @Column({
    type: DataType.BOOLEAN,
    defaultValue: false,
  })
  showBirthInScoreSheet: boolean;

  @ForeignKey(() => TournamentConfig)
  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  tournamentConfigsId: number;

  @ForeignKey(() => League)
  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  leagueId: number;

  @BelongsTo(() => League)
  league: League;

  @BelongsTo(() => TournamentConfig)
  tournamentConfig: TournamentConfig;

  @BelongsToMany(() => Team, () => TeamTournamentGroup)
  teams: Team[];

  @HasMany(() => TeamTournamentGroup)
  teamTournamentGroups: TeamTournamentGroup[];

  @HasMany(() => Registration)
  registrations: Registration[];

  @HasMany(() => Game)
  games: Game[];

  @HasMany(() => Tournament)
  tournaments: Tournament[];
}
