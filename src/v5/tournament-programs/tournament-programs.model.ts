import { Column, DataType, Model, Table } from 'sequelize-typescript';

@Table({ tableName: 'tournament_programs', timestamps: false })
export class TournamentProgram extends Model<TournamentProgram> {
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
    type: DataType.INTEGER,
    allowNull: false,
  })
  seasonSportId: number;
}
