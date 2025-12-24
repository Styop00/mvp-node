import {
  BelongsTo,
  Column,
  DataType,
  ForeignKey,
  Model,
  Table,
} from 'sequelize-typescript';
import { Message } from './messages.model';
import { User } from '../users/users.model';

@Table({ tableName: 'message_attachments', timestamps: false })
export class MessageAttachment extends Model<MessageAttachment> {
  @Column({
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  id: number;

  @ForeignKey(() => Message)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  messageId: number;

  @ForeignKey(() => User)
  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  filePath: string;

  @BelongsTo(() => Message)
  message: Message;
}
