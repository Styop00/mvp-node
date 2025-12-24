import {
  BelongsTo,
  Column,
  DataType,
  ForeignKey,
  Model,
  Table,
} from 'sequelize-typescript';
import { TournamentGroup } from 'src/v5/tournament-group/tournament-group.model';
import { Club } from '../clubs.model';

@Table({ tableName: 'registrations', timestamps: false })
export class Registration extends Model<Registration> {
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
  count: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  level: number;

  @ForeignKey(() => TournamentGroup)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  tournamentGroupId: number;

  @ForeignKey(() => Club)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  clubId: number;

  @BelongsTo(() => TournamentGroup)
  tournamentGroup: TournamentGroup;

  @BelongsTo(() => Club)
  club: Club;
}
