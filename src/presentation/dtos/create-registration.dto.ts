
import { ApiProperty } from '@nestjs/swagger';

export class CreateRegistrationDto {
    @ApiProperty({ description: 'ID do evento (opcional se passado na URL)', required: false })
    eventId?: number;
}
