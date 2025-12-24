import {
  BelongsTo,
  BelongsToMany,
  Column,
  DataType,
  ForeignKey, HasMany,
  Model,
  Table
} from "sequelize-typescript";
import { SeasonSport } from '../sports/season-sport/season-sport.model';
import { TournamentGroup } from '../tournament-group/tournament-group.model';
import { BlockedPeriodTournamentGroup } from './blocked-periods-tournament-groups.module';

@Table({ tableName: 'blocked_periods', timestamps: false })
export class BlockedPeriod extends Model<BlockedPeriod> {
  @Column({
    unique: true,
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  id: number;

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
    type: DataType.STRING,
    allowNull: true,
  })
  title: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  description: string;

  @Column({
    type: DataType.BOOLEAN,
    allowNull: false,
    defaultValue: false,
  })
  blockAll: boolean;

  @ForeignKey(() => SeasonSport)
  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  seasonSportId: number;

  @Column({
    type: DataType.BOOLEAN,
    allowNull: false,
    defaultValue: false,
  })
  isDeleted: boolean;

  @BelongsTo(() => SeasonSport)
  seasonSport: SeasonSport;

  @BelongsToMany(() => TournamentGroup, () => BlockedPeriodTournamentGroup)
  tournamentGroups: TournamentGroup[];

  @HasMany(() => BlockedPeriodTournamentGroup)
  blockedTournamentGroups: BlockedPeriodTournamentGroup[];
}
