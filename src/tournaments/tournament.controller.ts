import { Request, Response } from 'express';
import { TournamentService } from './tournament.service';

export const TournamentController = {
  getAll: async (req: Request, res: Response) => {
    const tournaments = await TournamentService.findAll();
    res.json(tournaments);
  },

  getOne: async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const tournament = await TournamentService.findById(id);
    if (!tournament) {
      return res.status(404).json({ message: 'Tournament not found' });
    }
    res.json(tournament);
  },

  create: async (req: Request, res: Response) => {
    const created = await TournamentService.create(req.body);
    res.status(201).json(created);
  },

  update: async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const updated = await TournamentService.update(id, req.body);
    if (!updated) {
      return res.status(404).json({ message: 'Tournament not found' });
    }
    res.json(updated);
  },

  remove: async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    await TournamentService.remove(id);
    res.status(204).send();
  },
};
