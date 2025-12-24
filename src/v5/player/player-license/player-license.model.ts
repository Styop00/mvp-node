import {
  Column,
  DataType,
  ForeignKey,
  Model,
  Table,
  BelongsTo,
} from 'sequelize-typescript';
import { Club } from 'src/v5/clubs/clubs.model';
import { Player } from '../player.model';
import { SeasonSport } from 'src/v5/sports/season-sport/season-sport.model';

@Table({ tableName: 'player_license', timestamps: false })
export class PlayerLicense extends Model<PlayerLicense> {
  @Column({
    unique: true,
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  id: number;

  @Column({
    type: DataType.DATE,
  })
  start: string;

  @Column({
    type: DataType.DATE,
  })
  end: string;

  @Column({
    type: DataType.STRING,
  })
  clubName: string;

  @ForeignKey(() => Club)
  @Column({
    type: DataType.INTEGER,
  })
  clubId: number;

  @ForeignKey(() => Player)
  @Column({
    type: DataType.INTEGER,
  })
  playerId: number;

  @Column({
    type: DataType.STRING,
  })
  status: string;

  @ForeignKey(() => SeasonSport)
  @Column({
    type: DataType.INTEGER,
  })
  seasonSportId: number;

  @Column({
    type: DataType.INTEGER,
  })
  identityId: number;

  @Column({
    type: DataType.INTEGER,
  })
  onContract: number;

  @BelongsTo(() => Club)
  club: Club;

  @BelongsTo(() => Player)
  player: Player;
}
