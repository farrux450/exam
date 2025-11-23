import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from 'src/users/users.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { User } from 'src/users/entities/user.entity';

@Injectable()
export class AuthService {
  constructor(
    private userService: UsersService,
    private jwtService: JwtService
  ) {}

  async register(dto) {
    const exist: User | null = await this.userService.findByEmail(dto.email);

    if (exist) throw new BadRequestException("Email already registered");

    const hashed = await bcrypt.hash(dto.password, 10);

    const user = await this.userService.create({
      full_name: dto.full_name,
      email: dto.email,
      password: hashed,
      role: "teacher"
    });

    return { message: "Registered", user };
  }

  async login(dto) {
    const user: User | null = await this.userService.findByEmail(dto.email);

    if (!user) throw new UnauthorizedException("User not found");

    const check = await bcrypt.compare(dto.password, user.password);

    if (!check) throw new UnauthorizedException("Invalid password");

    const token = await this.jwtService.signAsync({
      id: user.id,
      email: user.email,
      role: user.role
    });

    return { message: "Logged in", token, user };
  }
}
