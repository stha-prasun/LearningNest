import {
  Injectable,
  ConflictException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { User } from './user.entity';
import { AuthDto } from './dto/auth.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>, // TypeORM repo injected
    private jwtService: JwtService,
  ) {}

  async register(dto: AuthDto): Promise<{ message: string }> {
    // 1. Check if email already exists
    const existing = await this.userRepository.findOne({
      where: { email: dto.email },
    });
    if (existing) throw new ConflictException('Email already registered');

    // 2. Hash the password — NEVER store plain text
    const salt = await bcrypt.genSalt(10); // cost factor: 10 rounds
    const hashedPassword = await bcrypt.hash(dto.password, salt);

    // 3. Create and save user
    const user = this.userRepository.create({
      email: dto.email,
      password: hashedPassword,
    });
    await this.userRepository.save(user);

    return { message: 'User registered successfully' };
  }

  async login(dto: AuthDto): Promise<{ accessToken: string }> {
    // 1. Find user by email
    const user = await this.userRepository.findOne({
      where: { email: dto.email },
    });
    if (!user) throw new UnauthorizedException('Invalid credentials');

    // 2. Compare plain password against hashed one
    const isMatch = await bcrypt.compare(dto.password, user.password);
    if (!isMatch) throw new UnauthorizedException('Invalid credentials');

    // 3. Sign a JWT with the user's id and email as payload
    const payload = { sub: user.id, email: user.email };
    const accessToken = await this.jwtService.signAsync(payload);

    return { accessToken };
  }
}
