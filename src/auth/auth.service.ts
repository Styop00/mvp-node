import { ChangePasswordDto } from './dto/changePassword.dto';
import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from '../v5/users/dto/input/create-user.dto';
import { UsersService } from '../v5/users/users.service';
import { JwtService } from '@nestjs/jwt';
import { User } from '../v5/users/users.model';
import * as bcrypt from 'bcryptjs';
import { HttpService } from '@nestjs/axios';
import { InjectModel } from '@nestjs/sequelize';
import { Role } from '../v5/roles/roles.model';
import { CheckEmailDto } from './dto/checkEmail.dto';
import { MailService } from 'libs/mail/mail.service';
import { ResetPasswordDto } from './dto/resetPassword.dto';
import { UsersServiceOld } from '../old/users/users.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UsersService,
    private readonly mailService: MailService,
    private jwtService: JwtService,
    private readonly httpService: HttpService,
    private readonly userServiceOld: UsersServiceOld,
    @InjectModel(User) private userRepository: typeof User,
  ) {}

  async validateUser(email: string, password: string): Promise<any> {
    const user = await this.userService.findOne({ email: email.toLowerCase() });
    if (user && (await bcrypt.compare(password, user.password))) {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { password, ...result } = user.dataValues;
      return result;
    }
    return null;
  }

  async login(email: string, password: string): Promise<any> {
    const user = await this.validateUser(email.toLowerCase(), password);
    const { userRoles, ...userData } = user;
    if (user) {
      return {
        accessToken: this.jwtService.sign(
          { sub: userData },
          { expiresIn: '1y' },
        ),
        ...userData,
        userRoles,
      };
    }

    return null;
  }

  async registration(createUserDto: CreateUserDto) {
    if (process.env.NOD_ENV === 'prod') {
      await this.userServiceOld.register(
        createUserDto.email.toLowerCase(),
        createUserDto.name,
        createUserDto.disableEmails ? 1 : 0,
        createUserDto.license,
        createUserDto.gender,
        createUserDto.nationality,
        createUserDto.birthYear,
        createUserDto.birthMonth,
        createUserDto.birthDay,
      );
    }
    const user = await this.userService.createUser(createUserDto);
    if (user && user.password) {
      delete user.password;
    }

    const payload = { email: user.email, sub: user.id };
    const token = this.jwtService.sign(payload, { expiresIn: '30m' });

    this.mailService.sendMailVerifyEmail(user.email, user.name, token);

    return user;
  }

  async googleSignIn(token: string): Promise<any> {
    const res = await this.httpService.axiosRef.get(
      'https://www.googleapis.com/oauth2/v3/userinfo',
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );
    if (res.data) {
      let user = await this.userService.findOne({ email: res.data.email });
      if (!user) {
        if (process.env.NOD_ENV === 'prod') {
          await this.userServiceOld.register(res.data.email, res.data.name);
        }

        user = await this.userRepository.create({
          email: res.data.email,
          name: res.data.name,
          googleAccountId: res.data.sub,
          isVerified: true,
        });

        await user.reload({
          include: [Role],
        });
      }

      if (user) {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { password, ...result } = user.dataValues;
        return {
          accessToken: this.jwtService.sign({ sub: result }),
          ...result,
        };
      }
    }
  }

  async validateEmail(checkEmailDto: CheckEmailDto) {
    const user = await this.userService.findOne({
      email: checkEmailDto.email,
    });

    if (user) {
      if (user.disableEmails) {
        return 'Your account is disabled. Please contact Support.';
      } else if (!user.password && !user.googleAccountId) {
        const payload = { email: user.email, sub: user.id };

        const token = this.jwtService.sign(payload, { expiresIn: '30m' });
        this.mailService.sendMailCreatePassword(user.email, user.name, token);
        return 'Sent email.';
      } else if (user.googleAccountId) {
        throw new NotFoundException('Try signing in with your Google account.');
      } else if (user.isVerified === false) {
        const payload = { email: user.email, sub: user.id };

        const token = this.jwtService.sign(payload, { expiresIn: '30m' });
        await this.mailService.sendMailVerifyEmail(
          user.email,
          user.name,
          token,
        );
        return 'A new token has been sent because the previous one was expired.';
      }

      return { user: user };
    }
    return { user: user };
  }

  async forgetPassword(email: CheckEmailDto) {
    const response = await this.validateEmail(email);

    if (response) {
      const { user } = response as { user: User };
      const payload = { email: email, sub: user.id };
      const token = this.jwtService.sign(payload, { expiresIn: '30m' });
      this.mailService.sendMailResetPassword(user.email, user.name, token);
      return 'Sent mail';
    }
  }

  async resetPassword(
    resetPasswordDto: ResetPasswordDto,
  ): Promise<[affectedCount: number]> {
    const { email, newPassword } = resetPasswordDto;
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    return await this.userService.updateUser(
      { email },
      { password: hashedPassword, isVerified: true },
    );
  }

  async changePassword(
    changePasswordDto: ChangePasswordDto,
  ): Promise<[affectedCount: number] | string> {
    const { email, currentPassword, newPassword } = changePasswordDto;

    const user = await this.userService.findOne({ email });
    if (!user) {
      return 'User not found';
    }

    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
      return 'Incorrect current password';
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    return await this.userService.updateUser(
      { email },
      { password: hashedPassword},
    );
  }
}
