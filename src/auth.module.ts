
import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthService } from './application/services/auth.service';
import { AuthController } from './presentation/controllers/auth.controller';
import { User } from './domain/entities/user.entity';
import { JwtStrategy } from './auth/jwt.strategy';
import { MailService } from './application/services/mail.service';

@Module({
    imports: [
        TypeOrmModule.forFeature([User]),
        PassportModule,
        JwtModule.register({
            secret: 'SEGREDO_SUPER_SECRETO', // Em produção, usar process.env.JWT_SECRET
            signOptions: { expiresIn: '60m' },
        }),
    ],
    providers: [AuthService, JwtStrategy, MailService],
    controllers: [AuthController],
    exports: [AuthService],
})
export class AuthModule { }
