
import { Injectable, NotFoundException, ForbiddenException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Event } from '../../domain/entities/event.entity';
import { CreateEventDto } from '../../presentation/dtos/create-event.dto';
import { UpdateEventDto } from '../../presentation/dtos/update-event.dto';
import { User } from '../../domain/entities/user.entity';

@Injectable()
export class EventsService {
    constructor(
        @InjectRepository(Event)
        private eventsRepository: Repository<Event>,
    ) { }

    async create(createEventDto: CreateEventDto, user: User): Promise<Event> {
        const event = this.eventsRepository.create({
            ...createEventDto,
            local_endereco: createEventDto.local,
            organizador: user,
        });
        return this.eventsRepository.save(event);
    }

    async findAll(): Promise<Event[]> {
        return this.eventsRepository.find({
            where: { status: 'publicado' }, // Filter public only? Or all non-draft? Keeping simple.
            order: { data_inicio: 'ASC' },
            relations: ['organizador'],
        });
    }

    async findOne(id: number): Promise<Event> {
        const event = await this.eventsRepository.findOne({
            where: { id },
            relations: ['organizador'],
        });
        if (!event) {
            throw new NotFoundException(`Evento com ID ${id} não encontrado`);
        }
        return event;
    }

    async findAllByOrganizer(userId: number): Promise<Event[]> {
        return this.eventsRepository.find({
            where: { organizador: { id: userId } },
            order: { created_at: 'DESC' },
        });
    }

    async update(id: number, updateEventDto: UpdateEventDto, userId: number): Promise<Event> {
        const event = await this.findOne(id);
        if (event.organizador.id !== userId) {
            throw new ForbiddenException('Você não tem permissão para editar este evento');
        }

        const { local, ...rest } = updateEventDto;
        const updateData: any = { ...rest };
        if (local) {
            updateData.local_endereco = local;
        }

        await this.eventsRepository.update(id, updateData);
        return this.findOne(id);
    }

    async changeStatus(id: number, userId: number, status: string): Promise<Event> {
        const event = await this.findOne(id);
        if (event.organizador.id !== userId) throw new ForbiddenException('Sem permissão');
        event.status = status;
        return this.eventsRepository.save(event);
    }
}
