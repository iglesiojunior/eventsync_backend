
import { Entity, PrimaryGeneratedColumn, ManyToOne, Column, CreateDateColumn } from 'typeorm';
import { Registration } from './registration.entity';

@Entity('checkin_logs')
export class CheckinLog {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => Registration)
    inscricao: Registration;

    @Column({ default: 'manual' })
    metodo: string; // manual, qr

    @CreateDateColumn()
    timestamp: Date;
}
