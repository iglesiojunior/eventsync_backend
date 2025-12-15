
import { ApiProperty } from '@nestjs/swagger';

export class CreateReviewDto {
    @ApiProperty()
    eventId: number; // Could be param

    @ApiProperty({ minimum: 1, maximum: 5 })
    nota: number;

    @ApiProperty({ required: false })
    comentario?: string;
}
