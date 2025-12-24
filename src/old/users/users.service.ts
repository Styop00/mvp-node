import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { UserOld } from './users.model';

@Injectable()
export class UsersServiceOld {
  constructor(
    @InjectModel(UserOld, 'mysqlConnection')
    private userRepository: typeof UserOld,
  ) {}

  async register(
    userEmail: string,
    userName: string,
    userDisableEmails: number = null,
    userLicense: number = null,
    userGender: string = null,
    userNationality: string = null,
    userBirthYear: number = null,
    userBirthMonth: number = null,
    userBirthDay: number = null,
  ): Promise<UserOld> {
    const data = {
      userEmail: userEmail,
      userName: userName,
      userDisableEmails: userDisableEmails ?? 0,
      userLicense: userLicense ?? 0,
      userGender: userGender ?? '',
      userNationality: userNationality ?? '',
      userBirthYear: userBirthYear ?? 0,
      userBirthMonth: userBirthMonth ?? 0,
      userBirthDay: userBirthDay ?? 0,
      userCalKey: '',
      userPin: '',
    };
   
    return await this.userRepository.create(data);
  }
}
