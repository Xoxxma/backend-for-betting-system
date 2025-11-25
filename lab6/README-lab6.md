# Lab 6 – Refactoring backend for betting system

Практична робота №6.  
Мета – відрефакторити бекенд-проєкт букмекерської контори, винести бізнес-логіку в сервісний шар, додати валідацію через middleware та повертати DTO замість сирих сутностей БД.

## 1. Проєкт

Базовий проєкт – `BETTING-BACKEND` з попередньої ЛР5:

- Node.js + Express
- TypeScript
- TypeORM + PostgreSQL
- Сутності: `Tournament` та `Match` (кіберспортивний турнір і матч у турнірі)

У цій роботі рефакторинг виконувався на прикладі сутності **Tournament** (для Match можна застосувати аналогічний підхід).

---

## 2. Розподіл на шари

### 2.1. Service layer – `TournamentService`

Файл: `src/tournaments/tournament.service.ts`

```ts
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
