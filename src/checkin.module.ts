
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CheckinService } from './application/services/checkin.service';
import { CheckinController } from './presentation/controllers/checkin.controller';
import { Registration } from './domain/entities/registration.entity';

@Module({
    imports: [TypeOrmModule.forFeature([Registration])],
    controllers: [CheckinController],
    providers: [CheckinService],
})
export class CheckinModule { }
