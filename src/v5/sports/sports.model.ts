import { Column, DataType, HasMany, Model, Table } from 'sequelize-typescript';
import { SeasonSport } from './season-sport/season-sport.model';

@Table({ tableName: 'sports' })
export class Sport extends Model<Sport> {
  @Column({
    unique: true,
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  id: number;

  @Column({
    unique: true,
    type: DataType.STRING,
    allowNull: false,
  })
  name: string;

  @HasMany(() => SeasonSport)
  seasonSport: SeasonSport[];
}
