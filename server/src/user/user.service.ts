import * as bcrypt from 'bcrypt';
import * as _ from 'lodash';
import {
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { RegisterUserDto } from './dto/register-user.dto';
import { Repository } from 'typeorm';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async findByUsername(username: string) {
    return this.usersRepository.findOne({ where: { username } });
  }

  async register(registerUserDto: RegisterUserDto) {
    const hashedPassword = await bcrypt.hash(registerUserDto.password, 10);

    const newUser = this.usersRepository.create({
      username: registerUserDto.username,
      password: hashedPassword,
    });

    const savedUser = await this.usersRepository.save(newUser);

    return _.omit(savedUser, 'password');
  }

  async findAll() {
    const users = await this.usersRepository.find();
    return users.map((user) => _.omit(user, 'password'));
  }

  async findById(id: string) {
    const user = await this.usersRepository.findOne({ where: { id } });
    if (!user) {
      throw new NotFoundException('Пользователь не найден');
    }
    return _.omit(user, 'password');
  }
}
