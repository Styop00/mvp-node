import { Column, DataType, Model, Table } from 'sequelize-typescript';

@Table({ tableName: 'tournament_configs' })
export class TournamentConfig extends Model<TournamentConfig> {
  @Column({
    unique: true,
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  id: number;

  @Column({
    type: DataType.INTEGER,
    defaultValue: 0,
  })
  number: number;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  name: string;

  @Column({
    type: DataType.DATEONLY,
    allowNull: true,
  })
  gameDeadLine: string;

  @Column({
    type: DataType.DATEONLY,
    allowNull: true,
  })
  freeRescheduleUntilDate: string;

  @Column({
    type: DataType.DATEONLY,
    allowNull: true,
  })
  registrationDeadLine: string;

  @Column({
    type: DataType.INTEGER,
    defaultValue: 0,
  })
  minimumWarmupMinutes: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  expectedDurationMinutes: number;

  @Column({
    type: DataType.INTEGER,
    defaultValue: 0,
  })
  cooldownMinutes: number;

  @Column({
    type: DataType.INTEGER,
    defaultValue: 3,
  })
  refsPerGame: number;

  @Column({
    type: DataType.BOOLEAN,
    defaultValue: false,
  })
  refsFromAssociations: boolean;

  @Column({
    type: DataType.BOOLEAN,
    defaultValue: false,
  })
  '24secRequired': boolean;

  @Column({
    type: DataType.BOOLEAN,
    defaultValue: false,
  })
  statsRequired: boolean;

  @Column({
    type: DataType.BOOLEAN,
    defaultValue: false,
  })
  reportRequired: boolean;

  @Column({
    type: DataType.INTEGER,
    defaultValue: 1,
  })
  defaultScoreSheetType: number;

  @Column({
    type: DataType.BOOLEAN,
    defaultValue: false,
  })
  allowAdjustedScoreSheet: boolean;

  @Column({
    type: DataType.BOOLEAN,
    defaultValue: false,
  })
  inActive: boolean;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  courtRequirementId: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  seasonSportId: number;

  @Column({
    type: DataType.BOOLEAN,
    defaultValue: false,
  })
  deleted: boolean;

  @Column({
    type: DataType.BOOLEAN,
    defaultValue: false,
  })
  TLEditEnabled: boolean;

  @Column({
    type: DataType.BOOLEAN,
    defaultValue: false,
  })
  gamesHidden: boolean;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  information: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  earliestStart: string;

  @Column({
    type: DataType.DATE,
    allowNull: true,
  })
  CMTimeSetUntil: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  latestStart: string;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  coachLicenseTypeId: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  refPrio: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  allowMentorProspect: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  starRating: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  transportationFee: number;
}
