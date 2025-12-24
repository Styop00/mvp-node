import {
  BadRequestException,
  Body,
  Controller,
  Get,
  HttpStatus,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { CreateUserDto } from '../v5/users/dto/input/create-user.dto';
import { AuthService } from './auth.service';
import { LocalAuthGuard } from './guards/local-auth.guard';
import { Request } from 'express';
import { Public } from '../metadatas/public-route';
import {
  ApiBearerAuth,
  ApiBody,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { User } from '../v5/users/users.model';
import { LoginDto } from './dto/login.dto';
import { CheckEmailDto } from './dto/checkEmail.dto';
import { GoogleSignInDto } from './dto/googleSignIn.dto';
import { ResetPasswordDto } from './dto/resetPassword.dto';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from 'src/v5/users/users.service';
import { MailService } from 'libs/mail/mail.service';
import { ForgetPasswordDto } from './dto/forgetPassword.dto';
import { ChangePasswordDto } from './dto/changePassword.dto';

@ApiTags('Authentication')
@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly mailService: MailService,
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  @ApiOperation({ summary: 'Log In' })
  @ApiResponse({ status: HttpStatus.CREATED, type: User })
  @ApiBody({ type: LoginDto })
  @Public()
  @UseGuards(LocalAuthGuard)
  @Post('/login')
  login(@Req() req: Request) {
    return req.user;
  }

  @ApiOperation({ summary: 'Check user email' })
  @ApiResponse({ status: HttpStatus.CREATED, type: User })
  @ApiBody({ type: CheckEmailDto })
  @Public()
  @Post('/validate/email')
  async validateEmail(@Body() checkEmailDto: CheckEmailDto) {
    return this.authService.validateEmail(checkEmailDto);
  }

  @ApiOperation({ summary: 'Check user email' })
  @ApiResponse({ status: HttpStatus.CREATED, type: User })
  @ApiBody({ type: CheckEmailDto })
  @Public()
  @Get('verify-email')
  async verifyEmail(@Query('token') token: string) {
    try {
      const payload = this.jwtService.verify(token);
      await this.usersService.verifyUser(payload.sub);
      return 'Email verified successfully';
    } catch (error) {
      throw new BadRequestException('Invalid token');
    }
  }

  @ApiOperation({ summary: 'Sign in user via google api access token' })
  @ApiResponse({ status: HttpStatus.CREATED, type: User })
  @ApiBody({ type: GoogleSignInDto })
  @Public()
  @Post('/google/sign-in')
  async googleSignIn(@Body() googleSignInDto: GoogleSignInDto) {
    return this.authService.googleSignIn(googleSignInDto.accessToken);
  }

  @ApiOperation({ summary: 'Create user' })
  @ApiResponse({ status: HttpStatus.CREATED, type: User })
  @Public()
  @Post('/register')
  registration(@Body() createUserDto: CreateUserDto) {
    return this.authService.registration(createUserDto);
  }

  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create user' })
  @ApiResponse({ status: HttpStatus.CREATED, type: User })
  @Get('/me')
  getAuthUser(@Req() req: Request) {
    return req.user;
  }

  @ApiOperation({ summary: 'Reset password' })
  @ApiResponse({ status: HttpStatus.CREATED, type: User })
  @Public()
  @Post('/reset-password')
  async resetPassword(@Body() resetPasswordDto: ResetPasswordDto) {
    return this.authService.resetPassword(resetPasswordDto);
  }

  @ApiOperation({ summary: 'Forget password' })
  @ApiResponse({ status: HttpStatus.CREATED, type: User })
  @Public()
  @Post('/forget-password')
  async forgetPassword(@Body() forgetPasswordDto: ForgetPasswordDto) {
    return this.authService.forgetPassword(forgetPasswordDto);
  }

  @ApiOperation({ summary: 'Change password' })
  @ApiResponse({ status: HttpStatus.CREATED, type: User })
  @Public()
  @Post('/change-password')
  async changePassword(@Body() changePasswordDto: ChangePasswordDto) {
    return this.authService.changePassword(changePasswordDto);
  }
}
