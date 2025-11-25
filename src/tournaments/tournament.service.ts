import { AppDataSource } from '../data-source';
import { Tournament } from './tournament.entity';

const repo = AppDataSource.getRepository(Tournament);

export const TournamentService = {
  findAll: () => repo.find({ relations: ['matches'] }),
  findById: (id: number) =>
    repo.findOne({ where: { id }, relations: ['matches'] }),
  create: (data: Partial<Tournament>) => {
    const entity = repo.create(data);
    return repo.save(entity);
  },
  update: async (id: number, data: Partial<Tournament>) => {
    await repo.update({ id }, data);
    return repo.findOne({ where: { id }, relations: ['matches'] });
  },
  remove: async (id: number) => {
    await repo.delete({ id });
  },
};
