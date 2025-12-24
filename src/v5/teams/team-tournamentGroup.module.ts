import {
  BelongsTo,
  Column,
  DataType,
  ForeignKey,
  Model,
  Table,
} from 'sequelize-typescript';
import { Team } from './teams.model';
import { TournamentGroup } from '../tournament-group/tournament-group.model';

@Table({ tableName: 'team_tournament_group', timestamps: false })
export class TeamTournamentGroup extends Model<TeamTournamentGroup> {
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

  @ForeignKey(() => TournamentGroup)
  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  tournamentGroupId: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  level: number;

  @Column({
    type: DataType.BOOLEAN,
    defaultValue: false,
  })
  isDeleted: boolean;

  @BelongsTo(() => Team)
  team: Team;

  @BelongsTo(() => TournamentGroup)
  tournamentGroup: TournamentGroup;
}
