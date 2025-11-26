import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { LoginUserDto } from 'src/auth/dto/loginUser.dto';
import { RegisterUserDto } from 'src/auth/dto/registerUser.dto';
import { Repository } from 'typeorm';
import { Users } from './entities/user.entity';

@Injectable()
export class UserService {
  constructor(@InjectRepository(Users) private user: Repository<Users>) {}
  createUser(registerUserDto: RegisterUserDto) {
    const newUser = this.user.create(registerUserDto);
    return this.user.save(newUser);
  }

  async loginUser(loginUserDto: LoginUserDto) {
    const { email, password } = loginUserDto;
    const isValiduser = await this.user.findOneBy({ email });
    if (isValiduser) {
      const res = await bcrypt.compare(password, isValiduser.password);
      if (res) {
        const token = jwt.sign(
          { name: isValiduser.name, email: isValiduser.email },
          'afjaigfijgiagj',
          { expiresIn: '1h' },
        );
        return {
          message: 'Login Successful',
          token,
          user: {
            id: isValiduser.id,
            name: isValiduser.name,
            email: isValiduser.email,
          },
        };
      } else {
        return 'Wrong Password';
      }
    } else {
      return 'Invalid Credentials';
    }
  }
}
