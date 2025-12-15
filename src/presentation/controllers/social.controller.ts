
import { Controller, Post, Get, Body, Param, Put, UseGuards, Request, Query } from '@nestjs/common';
import { SocialService } from '../../application/services/social.service';
import { FriendRequestDto } from '../../presentation/dtos/friend-request.dto';
import { MessageDto } from '../../presentation/dtos/message.dto';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';

@ApiTags('Social')
@Controller('social')
export class SocialController {
    constructor(private readonly socialService: SocialService) { }

    @Post('friend-request')
    @UseGuards(AuthGuard('jwt'))
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Enviar solicitação de amizade' })
    sendRequest(@Body() dto: FriendRequestDto, @Request() req) {
        return this.socialService.sendFriendRequest(req.user.id, dto.targetUserId, dto.eventId);
    }

    @Put('friend-request/:id/respond')
    @UseGuards(AuthGuard('jwt'))
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Responder solicitação (aceitar/recusar)' })
    respondRequest(@Param('id') id: string, @Body('accept') accept: boolean, @Request() req) {
        return this.socialService.respondFriendRequest(+id, req.user.id, accept);
    }

    @Get('friends')
    @UseGuards(AuthGuard('jwt'))
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Listar amigos' })
    listFriends(@Request() req) {
        return this.socialService.listFriends(req.user.id);
    }

    @Get('friend-requests')
    @UseGuards(AuthGuard('jwt'))
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Listar solicitações pendentes' })
    listPending(@Request() req) {
        return this.socialService.listPendingRequests(req.user.id);
    }

    @Post('messages')
    @UseGuards(AuthGuard('jwt'))
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Enviar mensagem para amigo' })
    sendMessage(@Body() dto: MessageDto, @Request() req) {
        return this.socialService.sendMessage(req.user.id, dto.targetUserId, dto.conteudo);
    }

    @Get('messages')
    @UseGuards(AuthGuard('jwt'))
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Listar mensagens (todas)' })
    getMessages(@Request() req) {
        return this.socialService.getMessages(req.user.id);
    }
}
