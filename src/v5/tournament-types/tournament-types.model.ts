import { Column, DataType, Model, Table } from 'sequelize-typescript';

@Table({ tableName: 'tournament_types', timestamps: false })
export class TournamentType extends Model<TournamentType> {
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
