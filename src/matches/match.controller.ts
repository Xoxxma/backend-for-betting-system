import { Request, Response } from 'express';
import { MatchService } from './match.service';

export const MatchController = {
  getAll: async (req: Request, res: Response) => {
    const matches = await MatchService.findAll();
    res.json(matches);
  },

  getOne: async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const match = await MatchService.findById(id);
    if (!match) {
      return res.status(404).json({ message: 'Match not found' });
    }
    res.json(match);
  },

  create: async (req: Request, res: Response) => {
    try {
      const created = await MatchService.create(req.body);
      res.status(201).json(created);
    } catch (e: any) {
      res.status(400).json({ message: e.message });
    }
  },

  update: async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const updated = await MatchService.update(id, req.body);
    if (!updated) {
      return res.status(404).json({ message: 'Match not found' });
    }
    res.json(updated);
  },

  remove: async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    await MatchService.remove(id);
    res.status(204).send();
  },
};
