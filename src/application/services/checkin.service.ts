
import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Registration } from '../../domain/entities/registration.entity';
import { Event } from '../../domain/entities/event.entity';
import { CheckinDto } from '../../presentation/dtos/checkin.dto';

@Injectable()
export class CheckinService {
    constructor(
        @InjectRepository(Registration)
        private registrationsRepository: Repository<Registration>,
    ) { }

    async checkin(eventId: number, checkinDto: CheckinDto): Promise<Registration> {
        const { registrationId, userId } = checkinDto;
        let registration: Registration | null = null;

        if (registrationId) {
            registration = await this.registrationsRepository.findOne({
                where: { id: registrationId },
                relations: ['evento'],
            });
        } else if (userId) {
            registration = await this.registrationsRepository.findOne({
                where: { usuario: { id: userId }, evento: { id: eventId } },
                relations: ['evento'],
            });
        } else {
            throw new BadRequestException('Informe registrationId ou userId');
        }

        if (!registration) throw new NotFoundException('Inscrição não encontrada');

        if (registration.evento.id !== eventId) {
            throw new BadRequestException('Inscrição não pertence a este evento');
        }

        if (registration.status !== 'aprovada') {
            throw new BadRequestException('Inscrição não aprovada');
        }

        // Check limit
        if (registration.n_checkins_realizados >= registration.evento.n_checkins_permitidos) {
            throw new BadRequestException('Limite de check-ins atingido');
        }

        registration.n_checkins_realizados += 1;
        // Log could be added here (e.g., save to CheckinLog entity if it existed)

        return this.registrationsRepository.save(registration);
    }
}
