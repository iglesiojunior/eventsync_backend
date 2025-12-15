
import { Entity, PrimaryGeneratedColumn, ManyToOne, Column, CreateDateColumn } from 'typeorm';
import { User } from './user.entity';
import { Event } from './event.entity';

@Entity('avaliacoes')
export class Review {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => Event)
    evento: Event;

    @ManyToOne(() => User)
    usuario: User;

    @Column({ type: 'float' })
    nota: number; // 1 to 5

    @Column({ type: 'text', nullable: true })
    comentario: string;

    @CreateDateColumn()
    timestamp: Date;
}
