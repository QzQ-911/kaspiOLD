import {
  Controller,
  Post,
  Body,
  ForbiddenException,
  InternalServerErrorException,
  Get,
  Param,
} from '@nestjs/common';
import { UserService } from './user.service';
import { RegisterUserDto } from './dto/register-user.dto';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post('register')
  async register(@Body() registerUserDto: RegisterUserDto) {
    try {
      return await this.userService.register(registerUserDto);
    } catch (e: any) {
      if (e.code === '23505') {
        throw new ForbiddenException(
          'Пользователь с данным именем уже существует',
        );
      }
      throw new InternalServerErrorException('Что то пошло не так');
    }
  }

  @Get()
  async getAllUsers() {
    return this.userService.findAll();
  }

  @Get(':id')
  async getUserById(@Param('id') id: string) {
    return this.userService.findById(id);
  }
}
