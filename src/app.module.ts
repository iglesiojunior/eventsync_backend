import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { User } from './domain/entities/user.entity';
import { Event } from './domain/entities/event.entity';
import { Registration } from './domain/entities/registration.entity';
import { Friendship } from './domain/entities/friendship.entity';
import { Message } from './domain/entities/message.entity';
import { Review } from './domain/entities/review.entity';
import { CheckinLog } from './domain/entities/checkin-log.entity';

import { AuthModule } from './auth.module';
import { EventsModule } from './events.module';
import { RegistrationsModule } from './registrations.module';
import { CheckinModule } from './checkin.module';
import { ReviewsModule } from './reviews.module';
import { SocialModule } from './social.module';

import { ConfigModule, ConfigService } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get<string>('DB_HOST'),
        port: configService.get<number>('DB_PORT'),
        username: configService.get<string>('DB_USER'),
        password: configService.get<string>('DB_PASS'),
        database: configService.get<string>('DB_NAME'),
        entities: [User, Event, Registration, Friendship, Message, Review, CheckinLog],
        synchronize: true, // Em produção, mudar para false e usar migrations
      }),
      inject: [ConfigService],
    }),
    AuthModule,
    EventsModule,
    RegistrationsModule,
    CheckinModule,
    ReviewsModule,
    SocialModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }