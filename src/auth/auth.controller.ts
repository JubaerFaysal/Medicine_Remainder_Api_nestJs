import { Body, Controller, Get, Headers, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginUserDto } from './dto/loginUser.dto';
import { RegisterUserDto } from './dto/registerUser.dto';

@Controller('auth') //auth/register
export class AuthController {
  //authService: AuthService;
  constructor(private readonly authService: AuthService) {
    //this.authService = authService;
  }
  @Post('register')
  register(@Body() registerUserDto: RegisterUserDto) {
    const result = this.authService.userRegister(registerUserDto);
    return result;
  }
  @Post('login')
  login(@Body() LoginUserDto: LoginUserDto) {
    return this.authService.userLogin(LoginUserDto);
  }
  @Get('profile')
  getProfile(@Headers('authorization') authHeader: string) {
    console.log('Token:', authHeader);
    const token = authHeader.split(' ')[1];
    console.log('Extracted Token:', token);
    return this.authService.getProfile(token);
  }
}
