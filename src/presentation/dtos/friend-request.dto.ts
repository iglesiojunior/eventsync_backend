
import { ApiProperty } from '@nestjs/swagger';

export class FriendRequestDto {
    @ApiProperty()
    targetUserId: number;

    @ApiProperty()
    eventId: number; // Required to verify co-participation
}
