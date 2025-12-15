import { Controller, Post, Body, UnauthorizedException, HttpCode } from '@nestjs/common';
import { AuthService } from '../../application/services/auth.service';
import { LoginDto } from '../dtos/login.dto';
import { RegisterDto, ForgotPasswordDto, ResetPasswordDto } from '../dtos/auth-dtos';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService) { }

    @Post('login')
    @ApiOperation({ summary: 'Realizar login' })
    @ApiResponse({ status: 200, description: 'Login realizado com sucesso.' })
    @ApiResponse({ status: 401, description: 'Credenciais inválidas.' })
    async login(@Body() loginDto: LoginDto) {
        const user = await this.authService.validateUser(loginDto);
        if (!user) {
            throw new UnauthorizedException('Credenciais inválidas');
        }
        return this.authService.login(user); // returns { access_token: ... }
    }

    @Post('register')
    @ApiOperation({ summary: 'Registrar novo usuário' })
    async register(@Body() dto: RegisterDto) {
        return this.authService.register(dto);
    }

    @Post('forgot-password')
    @HttpCode(200)
    @ApiOperation({ summary: 'Recuperar senha (envia email simulado)' })
    async forgotPassword(@Body() dto: ForgotPasswordDto) {
        await this.authService.forgotPassword(dto);
        return { message: 'Se o email existir, um link de recuperação foi enviado.' };
    }

    @Post('reset-password')
    @HttpCode(200)
    @ApiOperation({ summary: 'Redefinir senha' })
    async resetPassword(@Body() dto: ResetPasswordDto) {
        await this.authService.resetPassword(dto);
        return { message: 'Senha redefinida com sucesso.' };
    }
}
