import { Request, Response } from 'express';
import { TournamentService } from './tournament.service';
import { TournamentResponseDTO } from '../dto/TournamentResponseDTO';

const tournamentService = new TournamentService();

export const TournamentController = {
  getAll: async (_req: Request, res: Response) => {
    const tournaments = await tournamentService.findAll();
    const dtoList = tournaments.map(
      (tournament) => new TournamentResponseDTO(tournament),
    );
    return res.json(dtoList);
  },

  getOne: async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const tournament = await tournamentService.findById(id);

    if (!tournament) {
      return res.status(404).json({ message: 'Tournament not found' });
    }

    return res.json(new TournamentResponseDTO(tournament));
  },

  create: async (req: Request, res: Response) => {
    const created = await tournamentService.create(req.body);
    return res.status(201).json(new TournamentResponseDTO(created));
  },

  update: async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const updated = await tournamentService.update(id, req.body);

    if (!updated) {
      return res.status(404).json({ message: 'Tournament not found' });
    }

    return res.json(new TournamentResponseDTO(updated));
  },

  remove: async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    await tournamentService.remove(id);
    return res.status(204).send();
  },
};
