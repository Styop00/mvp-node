import {
  BelongsTo,
  Column,
  DataType,
  ForeignKey,
  Model,
  Table,
} from 'sequelize-typescript';
import { User } from '../users/users.model';
import { Role } from './roles.model';
import { Club } from '../clubs/clubs.model';
import { Team } from '../teams/teams.model';

@Table({ tableName: 'user_roles', createdAt: false, updatedAt: false })
export class UserRoles extends Model<UserRoles> {
  @Column({
    unique: true,
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  id: number;

  @ForeignKey(() => Role)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  roleId: number;

  @ForeignKey(() => User)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  userId: number;

  @ForeignKey(() => Club)
  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  clubId: number;

  @ForeignKey(() => Team)
  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  teamId: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  seasonSportId: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  userRoleApprovedByUserId: number;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  userRoleSpec: string;

  @BelongsTo(() => User)
  user: User;

  @BelongsTo(() => Role)
  role: Role;

  @BelongsTo(() => Team)
  team: Team;

  @BelongsTo(() => Club)
  club: Club;
}
