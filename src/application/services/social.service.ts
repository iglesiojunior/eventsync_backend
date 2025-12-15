
import { Injectable, BadRequestException, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Friendship } from '../../domain/entities/friendship.entity';
import { Message } from '../../domain/entities/message.entity';
import { User } from '../../domain/entities/user.entity';
import { RegistrationsService } from './registrations.service';

@Injectable()
export class SocialService {
    constructor(
        @InjectRepository(Friendship)
        private friendshipRepo: Repository<Friendship>,
        @InjectRepository(Message)
        private messageRepo: Repository<Message>,
        @InjectRepository(User)
        private userRepo: Repository<User>,
        private registrationsService: RegistrationsService,
    ) { }

    async sendFriendRequest(userId: number, targetUserId: number, eventId: number): Promise<Friendship> {
        if (userId === targetUserId) throw new BadRequestException('Não pode adicionar a si mesmo');

        // Verify if both are registered and approved in the event
        // We need a method in RegistrationsService for this or access repo directly.
        // Ideally SocialModule imports RegistrationsModule.
        // For now assuming existing registrationsService.findAllForEvent returns all checkable registrations is inefficient
        // I will access repos directly if needed or add a checker method.
        // Let's assume we can query repositories locally if modules are imported.

        // Check existing
        const existing = await this.friendshipRepo.findOne({
            where: [
                { solicitante: { id: userId }, destinatario: { id: targetUserId } },
                { solicitante: { id: targetUserId }, destinatario: { id: userId } },
            ],
        });
        if (existing) throw new BadRequestException('Já existe solicitação ou amizade');

        // Rule: "Iniciar amizade: só se ambos inscritos no mesmo evento"
        // We need to verify this constraint.
        const userReg = await this.registrationsService.isRegisteredAndApproved(eventId, userId);
        const targetReg = await this.registrationsService.isRegisteredAndApproved(eventId, targetUserId); // Need to add this helper

        if (!userReg || !targetReg) {
            throw new BadRequestException('Ambos precisam estar inscritos e aprovados no evento para iniciar amizade');
        }

        const friendship = this.friendshipRepo.create({
            solicitante: { id: userId } as User,
            destinatario: { id: targetUserId } as User,
            status: 'pendente',
        });
        return this.friendshipRepo.save(friendship);
    }

    async respondFriendRequest(requestId: number, userId: number, accept: boolean): Promise<Friendship> {
        const request = await this.friendshipRepo.findOne({
            where: { id: requestId },
            relations: ['destinatario', 'solicitante'],
        });
        if (!request) throw new NotFoundException('Solicitação não encontrada');
        if (request.destinatario.id !== userId) throw new ForbiddenException('Solicitação não é para você');

        request.status = accept ? 'aceito' : 'recusado';
        return this.friendshipRepo.save(request);
    }

    async sendMessage(senderId: number, targetUserId: number, content: string): Promise<Message> {
        // Check friendship
        const friendship = await this.friendshipRepo.findOne({
            where: [
                { solicitante: { id: senderId }, destinatario: { id: targetUserId }, status: 'aceito' },
                { solicitante: { id: targetUserId }, destinatario: { id: senderId }, status: 'aceito' },
            ],
        });

        if (!friendship) throw new ForbiddenException('Vocês não são amigos (ou amizade não aceita)');

        const message = this.messageRepo.create({
            remetente: { id: senderId } as User,
            destinatario: { id: targetUserId } as User,
            conteudo: content,
        });
        return this.messageRepo.save(message);
    }

    async getMessages(userId: number): Promise<Message[]> {
        return this.messageRepo.find({
            where: [
                { remetente: { id: userId } },
                { destinatario: { id: userId } }
            ],
            order: { timestamp: 'DESC' },
            relations: ['remetente', 'destinatario']
        });
    }

    async listFriends(userId: number): Promise<Friendship[]> {
        return this.friendshipRepo.find({
            where: [
                { solicitante: { id: userId }, status: 'aceito' },
                { destinatario: { id: userId }, status: 'aceito' }
            ],
            relations: ['solicitante', 'destinatario']
        });
    }

    async listPendingRequests(userId: number): Promise<Friendship[]> {
        return this.friendshipRepo.find({
            where: { destinatario: { id: userId }, status: 'pendente' },
            relations: ['solicitante']
        });
    }
}
