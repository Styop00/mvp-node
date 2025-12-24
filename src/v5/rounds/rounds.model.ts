import { Column, DataType, ForeignKey, Model, Table } from "sequelize-typescript";
import { Tournament } from "../tournaments/tournaments.model";

@Table({ tableName: 'rounds', timestamps: false })
export class Round extends Model<Round> {
  @Column({
    unique: true,
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  id: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    defaultValue: 0,
  })
  number: number;

  @ForeignKey(() => Tournament)
  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  tournamentId: number;

  @Column({
    type: DataType.DATEONLY,
    allowNull: true,
  })
  fromDate: Date;

  @Column({
    type: DataType.DATEONLY,
    allowNull: true,
  })
  toDate: Date;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  week: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  year: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    defaultValue: 0,
  })
  type: number;

  @Column({
    type: DataType.BOOLEAN,
    allowNull: false,
    defaultValue: false,
  })
  forceCross: boolean;

  @Column({
    type: DataType.BOOLEAN,
    allowNull: false,
    defaultValue: false,
  })
  deleted: boolean;
}
