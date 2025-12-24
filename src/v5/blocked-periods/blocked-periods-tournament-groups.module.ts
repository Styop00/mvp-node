import {
  BelongsTo,
  Column,
  DataType,
  ForeignKey,
  Model,
  Table,
} from 'sequelize-typescript';
import { BlockedPeriod } from './blocked-periods.model';
import { TournamentGroup } from '../tournament-group/tournament-group.model';

@Table({ tableName: 'blocked_periods_tournament_groups', timestamps: false })
export class BlockedPeriodTournamentGroup extends Model<BlockedPeriodTournamentGroup> {
  @Column({
    unique: true,
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  id: number;

  @ForeignKey(() => BlockedPeriod)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  blockedPeriodId: number;

  @ForeignKey(() => TournamentGroup)
  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  tournamentGroupId: number;

  @BelongsTo(() => BlockedPeriod)
  blockedPeriod: BlockedPeriod;

  @BelongsTo(() => TournamentGroup)
  tournamentGroup: TournamentGroup;
}
