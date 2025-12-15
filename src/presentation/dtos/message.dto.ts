
import { ApiProperty } from '@nestjs/swagger';

export class MessageDto {
    @ApiProperty()
    targetUserId: number;

    @ApiProperty()
    conteudo: string;

    @ApiProperty({ required: false })
    anexo_url?: string;
}
