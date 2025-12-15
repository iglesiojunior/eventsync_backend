
import { Entity, PrimaryGeneratedColumn, ManyToOne, Column, CreateDateColumn } from 'typeorm';
import { User } from './user.entity';

@Entity('amizades')
export class Friendship {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => User)
    solicitante: User;

    @ManyToOne(() => User)
    destinatario: User;

    @Column({ default: 'pendente' }) // pendente, aceito, recusado
    status: string;

    @CreateDateColumn()
    timestamp: Date;
}
