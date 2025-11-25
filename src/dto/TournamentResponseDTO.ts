import { Tournament } from '../tournaments/tournament.entity';

export class TournamentResponseDTO {
  id: number;
  title: string;
  location?: string;
  prizePool?: number;

  constructor(entity: Tournament) {
    this.id = entity.id;
    this.title = entity.name;
    this.location = entity.location;
    this.prizePool = entity.prizePool;
  }
}
