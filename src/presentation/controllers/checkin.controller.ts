
import { Controller, Post, Param, Body, UseGuards } from '@nestjs/common';
import { CheckinService } from '../../application/services/checkin.service';
import { CheckinDto } from '../../presentation/dtos/checkin.dto';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';

@ApiTags('Checkin')
@Controller()
export class CheckinController {
    constructor(private readonly checkinService: CheckinService) { }

    @Post('events/:id/checkin')
    // @UseGuards(AuthGuard('jwt')) // Checkin usually done by staff or system. Prompt doesn't restrict, but usually secured. I'll add guard.
    // Actually, user says "Funcionalidade final para o dia do evento". Maybe the organizer does it?
    // Or the user does it via QR code?
    // I will enable AuthGuard for safety.
    @UseGuards(AuthGuard('jwt'))
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Realizar check-in' })
    checkin(@Param('id') eventId: string, @Body() checkinDto: CheckinDto) {
        return this.checkinService.checkin(+eventId, checkinDto);
    }
}
