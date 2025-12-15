import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  OneToMany,
} from 'typeorm';
import { Event } from './event.entity';
import { Registration } from './registration.entity';

@Entity('usuarios') // Nome da tabela no banco
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nome: string;

  @Column({ unique: true })
  email: string;

  @Column()
  senha_hash: string;

  @Column({ nullable: true })
  cidade: string;

  @Column({ nullable: true })
  foto_url: string;

  @Column({ default: true })
  visu_participacao: boolean;

  @Column({ type: 'float', default: 0 }) // 'float' define o tipo no Banco
  rating_organizador: number; // 'number' é o tipo no TypeScript

  @Column({ default: 'participante' }) // participante, organizador, admin
  role: string;

  @Column({ type: 'varchar', nullable: true })
  reset_token: string | null;

  @CreateDateColumn()
  created_at: Date;

  // Relacionamentos (Lado do Usuário)
  @OneToMany(() => Event, (evento) => evento.organizador)
  eventosOrganizados: Event[];

  @OneToMany(() => Registration, (inscricao) => inscricao.usuario)
  inscricoes: Registration[];
}
