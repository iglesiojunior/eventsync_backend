
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SocialService } from './application/services/social.service';
import { SocialController } from './presentation/controllers/social.controller';
import { Friendship } from './domain/entities/friendship.entity';
import { Message } from './domain/entities/message.entity';
import { User } from './domain/entities/user.entity';
import { RegistrationsModule } from './registrations.module';

@Module({
    imports: [
        TypeOrmModule.forFeature([Friendship, Message, User]),
        RegistrationsModule
    ],
    controllers: [SocialController],
    providers: [SocialService],
    exports: [SocialService],
})
export class SocialModule { }
