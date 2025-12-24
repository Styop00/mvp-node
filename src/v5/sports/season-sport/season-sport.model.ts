import {
  BelongsTo,
  BelongsToMany,
  Column,
  DataType,
  ForeignKey,
  HasMany,
  Model,
  Table,
} from 'sequelize-typescript';
import { Season } from '../../seasons/seasons.model';
import { Sport } from '../sports.model';
import { User } from '../../users/users.model';
import { UserSeasonSport } from '../../user-season-sports/user-season-sports.model';
import { ClubSeasonSport } from 'src/v5/clubs/club_season-sport.model';
import { VenueSeasonSport } from 'src/v5/venues/venue_season-sport.module';

@Table({ tableName: 'season_sport' })
export class SeasonSport extends Model<SeasonSport> {
  @Column({
    unique: true,
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  id: number;

  @ForeignKey(() => Season)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    unique: true,
  })
  seasonId: number;

  @ForeignKey(() => Sport)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  sportId: number;

  @BelongsToMany(() => User, () => UserSeasonSport)
  users: User[];

  @HasMany(() => ClubSeasonSport)
  clubSeasonSports: ClubSeasonSport[];

  @HasMany(() => VenueSeasonSport)
  venueSeasonSports: VenueSeasonSport[];

  @BelongsTo(() => Season)
  season: Season;
}
