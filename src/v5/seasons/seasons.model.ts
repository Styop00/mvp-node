import {
  Column,
  DataType,
  ForeignKey,
  HasMany,
  Model,
  Table,
} from 'sequelize-typescript';
import { Organizer } from '../organizers/organizers.model';
import { SeasonSport } from '../sports/season-sport/season-sport.model';

@Table({ tableName: 'seasons' })
export class Season extends Model<Season> {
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

  @ForeignKey(() => Organizer)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  organizerId: number;

  @HasMany(() => SeasonSport)
  seasonSports: SeasonSport[];
}
