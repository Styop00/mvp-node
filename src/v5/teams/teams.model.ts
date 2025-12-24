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
import { Club } from '../clubs/clubs.model';
import { SeasonSport } from '../sports/season-sport/season-sport.model';
import { TeamSeasonSport } from './team-seasonSport.module';
import { User } from '../users/users.model';
import { UserRoles } from '../roles/user-roles.module';
import { Op } from 'sequelize';
import { TournamentGroup } from '../tournament-group/tournament-group.model';
import { TeamTournamentGroup } from './team-tournamentGroup.module';
import { Tournament } from '../tournaments/tournaments.model';
import { TeamTournament } from './team-tournament.module';
import { CoachHistory } from '../coach/coach-history/coach-history.model';

@Table({ tableName: 'teams' })
export class Team extends Model<Team> {
  @Column({
    unique: true,
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  id: number;

  @ForeignKey(() => Club)
  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  clubId: number;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  localName: string;

  @Column({
    type: DataType.BOOLEAN,
    allowNull: true,
    defaultValue: false,
  })
  deleted: boolean;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  ancestorId: number;

  @Column({
    type: DataType.STRING,
    allowNull: false,
    defaultValue: 0,
  })
  calKey: string;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  license: number;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  tournamentName: string;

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
    type: DataType.INTEGER,
    allowNull: false,
    defaultValue: 0,
  })
  officialTypeId: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  officialTeamId: number;

  // It is the 1st,2nd, 3rd etc team in the club
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    defaultValue: 0,
  })
  clubRank: number;

  @BelongsTo(() => Club)
  club: Club;

  @BelongsToMany(() => SeasonSport, () => TeamSeasonSport)
  seasonSports: SeasonSport[];

  @HasMany(() => TeamSeasonSport)
  teamSeasonSport: TeamSeasonSport[];

  @BelongsToMany(() => TournamentGroup, () => TeamTournamentGroup)
  tournamentGroups: TournamentGroup[];

  @BelongsToMany(() => Tournament, () => TeamTournament)
  tournaments: Tournament[];

  @HasMany(() => TeamTournamentGroup)
  teamTournamentGroups: TeamTournamentGroup[];

  @HasMany(() => TeamTournament)
  teamTournament: TeamTournament[];

  @BelongsToMany(() => User, {
    through: {
      model: () => UserRoles,
      scope: {
        roleId: { [Op.in]: [5, 6, 7] },
        userRoleApprovedByUserId: { [Op.gt]: 0 },
      },
    },
    as: 'teamStaff',
  })
  teamStaff: User[];

  @HasMany(() => CoachHistory)
  coachHistories: CoachHistory[];

  @HasMany(() => UserRoles)
  userRoles: UserRoles[];
}
