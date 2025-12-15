
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RegistrationsService } from './application/services/registrations.service';
import { PaymentService } from './application/services/payment.service';
import { RegistrationsController } from './presentation/controllers/registrations.controller';
import { Registration } from './domain/entities/registration.entity';
import { Event } from './domain/entities/event.entity';

@Module({
    imports: [TypeOrmModule.forFeature([Registration, Event])],
    controllers: [RegistrationsController],
    providers: [RegistrationsService, PaymentService],
    exports: [RegistrationsService],
})
export class RegistrationsModule { }
