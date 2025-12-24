import {
  Column,
  DataType,
  HasMany,
  Model,
  Table,
  ForeignKey, BelongsTo
} from "sequelize-typescript";
import { Person } from '../person/person.model';
import { PlayerLicense } from './player-license/player-license.model';

@Table({ tableName: 'player' })
export class Player extends Model<Player> {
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
  })
  license: string;

  @ForeignKey(() => Person)
  @Column({
    type: DataType.INTEGER,
  })
  personId: number;

  @Column({
    type: DataType.STRING,
  })
  jerseyNumber: string;

  @HasMany(() => PlayerLicense)
  playerLicenses: PlayerLicense[];

  @BelongsTo(() => Person)
  person: Person;
}
