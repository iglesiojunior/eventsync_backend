
import { NestFactory } from '@nestjs/core';
import { AppModule } from '../../app.module';
import { User } from '../../domain/entities/user.entity';
import { getRepositoryToken } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import * as dotenv from 'dotenv';

dotenv.config();

async function bootstrap() {
    const app = await NestFactory.createApplicationContext(AppModule);
    const userRepository = app.get(getRepositoryToken(User));

    const adminEmail = 'admin@eventsync.com';
    const existingAdmin = await userRepository.findOne({ where: { email: adminEmail } });

    if (!existingAdmin) {
        const password = await bcrypt.hash('admin123', 10);
        const admin = userRepository.create({
            nome: 'Administrador',
            email: adminEmail,
            senha_hash: password,
            role: 'admin',
        });
        await userRepository.save(admin);
        console.log('✅ Admin user created!');
    } else {
        console.log('ℹ️ Admin user already exists.');
    }

    await app.close();
}
bootstrap();
