
import { Entity, PrimaryGeneratedColumn, ManyToOne, Column, CreateDateColumn } from 'typeorm';
import { User } from './user.entity';

@Entity('mensagens')
export class Message {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => User)
    remetente: User;

    @ManyToOne(() => User)
    destinatario: User;

    @Column({ type: 'text' })
    conteudo: string;

    @Column({ nullable: true })
    anexo_url: string;

    @CreateDateColumn()
    timestamp: Date;
}
