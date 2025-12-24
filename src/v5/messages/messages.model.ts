import {
  BelongsTo,
  Column,
  DataType,
  ForeignKey,
  HasMany,
  Model,
  Table,
} from 'sequelize-typescript';
import { User } from '../users/users.model';
import { MessageAttachment } from './message-attachments.module';

@Table({ tableName: 'messages', updatedAt: false, createdAt: 'sent' })
export class Message extends Model<Message> {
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
  })
  typeId: number;

  @Column({
    type: DataType.TEXT,
    allowNull: false,
  })
  html: string;

  @ForeignKey(() => User)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  userId: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  toId: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  restriction: number;

  @Column({
    type: DataType.DATE,
    allowNull: true,
  })
  notificationTime: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  email: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  subject: string;

  @BelongsTo(() => User)
  writer: User;

  @HasMany(() => MessageAttachment)
  attachments: MessageAttachment[];
}
