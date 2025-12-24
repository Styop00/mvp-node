import { BelongsTo, Column, DataType, ForeignKey, Model, Table } from "sequelize-typescript";
import { TournamentProgram } from "../tournament-programs/tournament-programs.model";

@Table({ tableName: 'tournament_program_items', timestamps: false })
export class TournamentProgramItem extends Model<TournamentProgramItem> {
  @Column({
    unique: true,
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  id: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  roundNumber: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  homeKey: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  awayKey: number;

  @ForeignKey(() => TournamentProgram)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  tournamentProgramId: number;

  @BelongsTo(() => TournamentProgram)
  tournamentProgram: TournamentProgram;
}
