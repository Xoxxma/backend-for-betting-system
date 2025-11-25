import { AppDataSource } from '../data-source';
import { Match } from './match.entity';
import { Tournament } from '../tournaments/tournament.entity';

const matchRepo = AppDataSource.getRepository(Match);
const tournamentRepo = AppDataSource.getRepository(Tournament);

export const MatchService = {
  findAll: () => matchRepo.find(), // благодаря eager: true тут уже будет tournament
  findById: (id: number) => matchRepo.findOne({ where: { id } }),
  create: async (data: { name: string; game?: string; startTime?: Date; tournamentId: number }) => {
    const tournament = await tournamentRepo.findOneBy({ id: data.tournamentId });
    if (!tournament) {
      throw new Error('Tournament not found');
    }

    const entity = matchRepo.create({
      name: data.name,
      game: data.game,
      startTime: data.startTime,
      tournament,
    });
    return matchRepo.save(entity);
  },
  update: async (id: number, data: Partial<{ name: string; game: string; startTime: Date }>) => {
    await matchRepo.update({ id }, data);
    return matchRepo.findOne({ where: { id } });
  },
  remove: async (id: number) => {
    await matchRepo.delete({ id });
  },
};
