import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Match } from '../matches/match.entity';

@Entity()
export class Tournament {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string; // назва турніру (The International, Major, Winter Cup)

  @Column({ nullable: true })
  location?: string;

  @Column('integer', { nullable: true })
  prizePool?: number; // призовий фонд у доларах/гривнях

  @Column({ type: 'date', nullable: true })
  startDate?: string;

  @Column({ type: 'date', nullable: true })
  endDate?: string;

  @OneToMany(() => Match, (match) => match.tournament)
  matches!: Match[];
}
