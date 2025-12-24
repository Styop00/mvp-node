import { Column, DataType, Model, Table } from 'sequelize-typescript';

@Table({ tableName: 'tournament_registration_types', timestamps: false })
export class TournamentRegistrationType extends Model<TournamentRegistrationType> {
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
