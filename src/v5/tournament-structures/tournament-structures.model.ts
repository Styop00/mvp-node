import { Column, DataType, Model, Table } from 'sequelize-typescript';

@Table({ tableName: 'tournament_structures', timestamps: false })
export class TournamentStructure extends Model<TournamentStructure> {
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
}
