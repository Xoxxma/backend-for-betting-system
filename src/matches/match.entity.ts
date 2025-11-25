import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Tournament } from '../tournaments/tournament.entity';

@Entity()
export class Match {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string; // наприклад "Grand Final", "Upper Bracket Semi"

  @Column({ type: 'timestamp', nullable: true })
  startTime?: Date;

  @Column({ type: 'varchar', length: 50, nullable: true })
  game?: string; // Dota 2, CS2, Valorant тощо

  // ключовий зв'язок: багато матчів належать одному турніру
  @ManyToOne(() => Tournament, (tournament) => tournament.matches, {
    eager: true, // завжди підвантажуємо турнір разом з матчем (JOIN)
    onDelete: 'CASCADE',
  })
  tournament!: Tournament;
}
