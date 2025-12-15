
import { ApiProperty } from '@nestjs/swagger';

export class RegisterDto {
    @ApiProperty({ example: 'João Silva' })
    nome: string;

    @ApiProperty({ example: 'joao@email.com' })
    email: string;

    @ApiProperty({ example: 'senha123' })
    senha: string;
}

export class ForgotPasswordDto {
    @ApiProperty({ example: 'joao@email.com' })
    email: string;
}

export class ResetPasswordDto {
    @ApiProperty({ example: '123456' })
    token: string;

    @ApiProperty({ example: 'novaSenha123' })
    novaSenha: string;
}
