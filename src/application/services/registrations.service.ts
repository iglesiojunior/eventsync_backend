
import { Injectable, NotFoundException, BadRequestException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Registration } from '../../domain/entities/registration.entity';
import { Event } from '../../domain/entities/event.entity';
import { User } from '../../domain/entities/user.entity';
import { PaymentService } from './payment.service';

@Injectable()
export class RegistrationsService {
    constructor(
        @InjectRepository(Registration)
        private registrationsRepository: Repository<Registration>,
        @InjectRepository(Event)
        private eventsRepository: Repository<Event>,
        private paymentService: PaymentService,
    ) { }

    async create(eventId: number, userId: number): Promise<Registration> {
        const event = await this.eventsRepository.findOne({ where: { id: eventId } });
        if (!event) throw new NotFoundException('Evento não encontrado');
        if (event.status !== 'publicado' && event.status !== 'inscricoes_abertas' && event.status !== 'em_andamento') {
            // Maybe organizer can register? Assuming strict public rule.
            // throw new BadRequestException('Evento não está aceitando inscrições no momento');
            // Relaxed for now or check 'inscricoes_abertas' status specifically if strictly using status field.
        }

        // Check dates and max participants
        const now = new Date();
        if (event.inscricao_abre && now < event.inscricao_abre) throw new BadRequestException('Inscrições ainda não abriram');
        if (event.inscricao_fecha && now > event.inscricao_fecha) throw new BadRequestException('Inscrições encerradas');
        if (event.max_inscricoes) {
            const count = await this.registrationsRepository.count({ where: { evento: { id: eventId }, status: 'aprovada' } });
            if (count >= event.max_inscricoes) throw new BadRequestException('Vagas esgotadas');
        }

        const existing = await this.registrationsRepository.findOne({
            where: { evento: { id: eventId }, usuario: { id: userId } },
        });
        if (existing) throw new ConflictException('Usuário já inscrito neste evento');

        let initialStatus = event.exige_aprovacao ? 'pendente' : 'aprovada';
        if (event.preco > 0) { // Paid event
            initialStatus = 'aguardando_pagamento';
        }

        const registration = this.registrationsRepository.create({
            evento: event,
            usuario: { id: userId } as User,
            status: initialStatus,
        });

        return this.registrationsRepository.save(registration);
    }

    async findAllForEvent(eventId: number, organizerId: number): Promise<Registration[]> {
        const event = await this.eventsRepository.findOne({ where: { id: eventId }, relations: ['organizador'] });
        if (!event) throw new NotFoundException('Evento não encontrado');
        if (event.organizador.id !== organizerId) {
            throw new BadRequestException('Apenas o organizador pode ver os inscritos');
        }

        return this.registrationsRepository.find({
            where: { evento: { id: eventId } },
            relations: ['usuario'],
        });
    }

    async approve(registrationId: number, organizerId: number): Promise<Registration> {
        const registration = await this.registrationsRepository.findOne({
            where: { id: registrationId },
            relations: ['evento', 'evento.organizador'],
        });

        if (!registration) throw new NotFoundException('Inscrição não encontrada');

        if (registration.evento.organizador.id !== organizerId) {
            throw new BadRequestException('Apenas o organizador pode aprovar inscrições');
        }

        registration.status = 'aprovada';
        // If it was paid, approving assumes payment confirmed or manually overriding.
        // Ideally use confirmPayment for that.

        return this.registrationsRepository.save(registration);
    }

    async reject(registrationId: number, organizerId: number): Promise<Registration> {
        const registration = await this.registrationsRepository.findOne({
            where: { id: registrationId },
            relations: ['evento', 'evento.organizador'],
        });
        if (!registration) throw new NotFoundException('Inscrição não encontrada');
        if (registration.evento.organizador.id !== organizerId) throw new BadRequestException('Sem permissão');

        registration.status = 'recusada';
        return this.registrationsRepository.save(registration);
    }

    async confirmPayment(registrationId: number, organizerId: number): Promise<Registration> {
        const registration = await this.registrationsRepository.findOne({
            where: { id: registrationId },
            relations: ['evento', 'evento.organizador'],
        });
        if (!registration) throw new NotFoundException('Inscrição não encontrada');
        if (registration.evento.organizador.id !== organizerId) throw new BadRequestException('Sem permissão');

        registration.status = 'aprovada'; // Or 'confirmada'
        return this.registrationsRepository.save(registration);
    }

    async isRegisteredAndApproved(eventId: number, userId: number): Promise<boolean> {
        const reg = await this.registrationsRepository.findOne({
            where: { evento: { id: eventId }, usuario: { id: userId }, status: 'aprovada' }
        });
        return !!reg;
    }
}
