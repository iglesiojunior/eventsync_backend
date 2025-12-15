import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne } from 'typeorm';
import { User } from './user.entity';
import { Event } from './event.entity';

@Entity('inscricoes')
export class Registration {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ default: 'pendente' })
  status: string; // pendente, aprovada, recusada

  @CreateDateColumn()
  timestamp_inscricao: Date;

  @Column({ default: 0 })
  n_checkins_realizados: number;

  @Column({ default: false })
  certificado_emitido: boolean;

  // Relacionamentos
  @ManyToOne(() => User, (user) => user.inscricoes)
  usuario: User;

  @ManyToOne(() => Event, (evento) => evento.inscricoes)
  evento: Event;
}