import { Column, DataType, Model, Table } from 'sequelize-typescript';

@Table({ tableName: 'reservation_types', timestamps: false })
export class ReservationType extends Model<ReservationType> {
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
  text: string;
}
