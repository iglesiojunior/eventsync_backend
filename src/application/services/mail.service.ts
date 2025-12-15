
import { Injectable, Logger } from '@nestjs/common';
import * as nodemailer from 'nodemailer';

@Injectable()
export class MailService {
    private readonly logger = new Logger(MailService.name);
    private transporter: nodemailer.Transporter;

    constructor() {
        this.initializeTransporter();
    }

    private async initializeTransporter() {
        // Check if we have real SMTP credentials in env, else use Ethereal
        if (process.env.SMTP_HOST) {
            this.transporter = nodemailer.createTransport({
                host: process.env.SMTP_HOST,
                port: Number(process.env.SMTP_PORT) || 587,
                auth: {
                    user: process.env.SMTP_USER,
                    pass: process.env.SMTP_PASS,
                },
            });
        } else {
            // Use Ethereal for Dev
            try {
                const testAccount = await nodemailer.createTestAccount();
                this.transporter = nodemailer.createTransport({
                    host: 'smtp.ethereal.email',
                    port: 587,
                    secure: false,
                    auth: {
                        user: testAccount.user,
                        pass: testAccount.pass,
                    },
                });
                this.logger.log(`📧 SMTP de Teste configurado (Ethereal). User: ${testAccount.user}`);
            } catch (err) {
                this.logger.error('Falha ao criar conta Ethereal', err);
            }
        }
    }

    async sendWelcome(email: string, nome: string) {
        if (!this.transporter) await this.initializeTransporter();

        const info = await this.transporter.sendMail({
            from: '"EventSync" <noreply@eventsync.com>',
            to: email,
            subject: 'Bem-vindo ao EventSync!',
            text: `Olá ${nome}, sua conta foi criada com sucesso!`,
            html: `<b>Olá ${nome}</b>, sua conta foi criada com sucesso!`,
        });

        this.logger.log(`📧 Email enviado: ${info.messageId}`);
        this.logger.log(`🔗 Preview URL: ${nodemailer.getTestMessageUrl(info)}`);
    }

    async sendPasswordReset(email: string, token: string) {
        if (!this.transporter) await this.initializeTransporter();

        const info = await this.transporter.sendMail({
            from: '"EventSync" <noreply@eventsync.com>',
            to: email,
            subject: 'Recuperação de Senha',
            text: `Seu token de recuperação é: ${token}`,
            html: `<p>Seu token de recuperação é: <b>${token}</b></p>`,
        });

        this.logger.log(`📧 Email enviado: ${info.messageId}`);
        this.logger.log(`🔗 Preview URL: ${nodemailer.getTestMessageUrl(info)}`);
    }
}
