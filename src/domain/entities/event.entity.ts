import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, OneToMany } from 'typeorm';
import { User } from './user.entity';
import { Registration } from './registration.entity';

@Entity('eventos')
export class Event {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  titulo: string;

  @Column({ type: 'text', nullable: true })
  descricao: string;

  @Column({ nullable: true })
  local_endereco: string;

  @Column({ nullable: true })
  local_url: string;

  @Column()
  data_inicio: Date;

  @Column()
  data_fim: Date;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  preco: number;

  @Column({ nullable: true })
  chave_pix: string;

  @Column({ default: 'gratuito' }) // gratuito, pago
  tipo: string;

  @Column({ default: false })
  exige_aprovacao: boolean;

  @Column({ nullable: true })
  inscricao_abre: Date;

  @Column({ nullable: true })
  inscricao_fecha: Date;

  @Column({ nullable: true })
  max_inscricoes: number;

  @Column({ default: 1 })
  n_checkins_permitidos: number;

  @Column({ default: 'rascunho' })
  status: string;

  @CreateDateColumn()
  created_at: Date;

  // Relacionamentos
  @ManyToOne(() => User, (user) => user.eventosOrganizados)
  organizador: User;

  @OneToMany(() => Registration, (inscricao) => inscricao.evento)
  inscricoes: Registration[];
}