
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from '../../domain/entities/user.entity';
import { LoginDto } from '../../presentation/dtos/login.dto';
import { RegisterDto, ForgotPasswordDto, ResetPasswordDto } from '../../presentation/dtos/auth-dtos';
import { MailService } from './mail.service';
import { BadRequestException } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid'; // Standard node uuid or just random string

@Injectable()
export class AuthService {
    constructor(
        @InjectRepository(User)
        private usersRepository: Repository<User>,
        private jwtService: JwtService,
        private mailService: MailService,
    ) { }

    async validateUser(loginDto: LoginDto): Promise<any> {
        const { email, senha } = loginDto;
        const user = await this.usersRepository.findOne({ where: { email } });

        if (user && (await bcrypt.compare(senha, user.senha_hash))) {
            const { senha_hash, ...result } = user;
            return result;
        }
        return null;
    }

    async login(user: any) {
        const payload = { email: user.email, sub: user.id };
        return {
            access_token: this.jwtService.sign(payload),
        };
    }

    async register(dto: RegisterDto): Promise<User> {
        const existing = await this.usersRepository.findOne({ where: { email: dto.email } });
        if (existing) throw new BadRequestException('Email já cadastrado');

        const hashedPassword = await bcrypt.hash(dto.senha, 10);
        const user = this.usersRepository.create({
            nome: dto.nome,
            email: dto.email,
            senha_hash: hashedPassword,
        });

        const savedUser = await this.usersRepository.save(user);
        await this.mailService.sendWelcome(savedUser.email, savedUser.nome);
        return savedUser;
    }

    async forgotPassword(dto: ForgotPasswordDto): Promise<void> {
        const user = await this.usersRepository.findOne({ where: { email: dto.email } });
        if (!user) return; // Silent fail for security

        const token = Math.random().toString(36).substring(2, 8).toUpperCase(); // Simple 6 char token
        user.reset_token = token;
        await this.usersRepository.save(user);

        await this.mailService.sendPasswordReset(user.email, token);
    }

    async resetPassword(dto: ResetPasswordDto): Promise<void> {
        const user = await this.usersRepository.findOne({ where: { reset_token: dto.token } });
        if (!user) throw new BadRequestException('Token inválido');

        user.senha_hash = await bcrypt.hash(dto.novaSenha, 10);
        user.reset_token = null;
        await this.usersRepository.save(user);
    }
}
