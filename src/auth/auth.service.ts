import { Injectable } from '@nestjs/common';
import bcrypt from 'bcrypt';
import { UserService } from 'src/user/user.service';
import { LoginUserDto } from './dto/loginUser.dto';
import { RegisterUserDto } from './dto/registerUser.dto';

@Injectable()
export class AuthService {
  constructor(private readonly userService: UserService) {}
  async userRegister(registerUserDto: RegisterUserDto) {
    // console.log('Register User DTO:', registerUserDto);
    const hashedPassword = await bcrypt.hash(registerUserDto.password, 10);
    //console.log('Hashed Password:', hashedPassword);
    const createUserResult = this.userService.createUser({
      ...registerUserDto,
      password: hashedPassword,
    });
    return createUserResult;
  }
  userLogin(loginUserDto: LoginUserDto) {
    // Logic for user login
    const { email, password } = loginUserDto;
    return this.userService.loginUser(email, password);
  }
  getProfile(token: string) {
    // Logic to decode token and get user profile
    return { message: 'Profile data', token };
  }
}
