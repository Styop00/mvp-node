import { Column, DataType, HasMany, Model, Table } from 'sequelize-typescript';
import { Season } from '../seasons/seasons.model';

@Table({ tableName: 'organizers' })
export class Organizer extends Model<Organizer> {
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
    type: DataType.STRING,
    allowNull: false,
  })
  invoicePrefix: string;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    defaultValue: 1,
  })
  nextInvoiceNumber: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    defaultValue: 0,
  })
  nextCoachLicense: number;

  @HasMany(() => Season)
  seasons: Season[];
}
