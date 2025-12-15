
import { ApiProperty } from '@nestjs/swagger';

export class CheckinDto {
    @ApiProperty({ description: 'ID da inscrição (opcional se userId fornecido)', required: false })
    registrationId?: number;

    @ApiProperty({ description: 'ID do usuário (opcional se registrationId fornecido)', required: false })
    userId?: number;
}
