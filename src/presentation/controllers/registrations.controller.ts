
import { Controller, Post, Get, Patch, Param, UseGuards, Request, Body } from '@nestjs/common';
import { RegistrationsService } from '../../application/services/registrations.service';
import { CreateRegistrationDto } from '../../presentation/dtos/create-registration.dto';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('Registrations')
@Controller()
export class RegistrationsController {
    constructor(private readonly registrationsService: RegistrationsService) { }

    @Post('events/:id/register')
    @UseGuards(AuthGuard('jwt'))
    @ApiBearerAuth()
    @ApiOperation({
        summary: 'Solicitar inscrição em evento',
        description: `Inscreve o usuário logado no evento. 
        - Se o evento for PAGO, retorna o código **PIX Copia e Cola** e o QR Code (payload) para pagamento.
        - O status da inscrição será 'aguardando_pagamento'.
        - Se o evento for GRATUITO, a inscrição é confirmada automaticamente.`
    })
    @ApiResponse({ status: 201, description: 'Inscrição realizada. Retorna dados da inscrição e payload PIX se aplicável.' })
    create(@Param('id') eventId: string, @Body() createDto: CreateRegistrationDto, @Request() req) {
        return this.registrationsService.create(+eventId, req.user.id);
    }

    @Get('events/:id/registrations')
    @UseGuards(AuthGuard('jwt'))
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Listar inscritos (Organizador)' })
    findAll(@Param('id') eventId: string, @Request() req) {
        return this.registrationsService.findAllForEvent(+eventId, req.user.id);
    }

    @Patch('registrations/:id/approve')
    @UseGuards(AuthGuard('jwt'))
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Aprovar inscrição' })
    approve(@Param('id') id: string, @Request() req) {
        return this.registrationsService.approve(+id, req.user.id);
    }

    @Patch('registrations/:id/reject')
    @UseGuards(AuthGuard('jwt'))
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Recusar inscrição' })
    reject(@Param('id') id: string, @Request() req) {
        return this.registrationsService.reject(+id, req.user.id);
    }

    @Patch('registrations/:id/confirm-payment')
    @UseGuards(AuthGuard('jwt'))
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Confirmar pagamento' })
    confirmPayment(@Param('id') id: string, @Request() req) {
        return this.registrationsService.confirmPayment(+id, req.user.id);
    }
}
