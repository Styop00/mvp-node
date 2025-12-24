import { Column, DataType, Model, Table } from 'sequelize-typescript';

@Table({ tableName: 'regions', timestamps: false })
export class Region extends Model<Region> {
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
