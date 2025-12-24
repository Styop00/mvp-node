import { Column, DataType, Model, Table } from 'sequelize-typescript';

@Table({
  tableName: 'tblUser',
  createdAt: 'created',
  updatedAt: 'updated',
})
export class UserOld extends Model<UserOld> {
  @Column({
    unique: true,
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  userId: number;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  userEmail: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  userName: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
    defaultValue: '',
  })
  userPicture: string;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    defaultValue: 0,
  })
  userDisableEmails: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    defaultValue: 0,
  })
  userLicense: number;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  userGender: string;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    defaultValue: 0,
  })
  userBirthYear: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    defaultValue: 0,
  })
  userBirthMonth: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    defaultValue: 0,
  })
  userBirthDay: number;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  userNationality: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  userCalKey: string;

  @Column({
    type: DataType.STRING(4),
    allowNull: true,
  })
  userPin: string;
}
