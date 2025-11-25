import { AppDataSource } from '../data-source';
import { Tournament } from './tournament.entity';

export class TournamentService {
  private repo = AppDataSource.getRepository(Tournament);

  async findAll(): Promise<Tournament[]> {
    return this.repo.find({ relations: ['matches'] });
  }

  async findById(id: number): Promise<Tournament | null> {
    return this.repo.findOne({ where: { id }, relations: ['matches'] });
  }

  async create(data: Partial<Tournament>): Promise<Tournament> {
    const entity = this.repo.create(data);
    return this.repo.save(entity);
  }

  async update(
    id: number,
    data: Partial<Tournament>,
  ): Promise<Tournament | null> {
    await this.repo.update({ id }, data);
    return this.findById(id);
  }

  async remove(id: number): Promise<void> {
    await this.repo.delete({ id });
  }
}
