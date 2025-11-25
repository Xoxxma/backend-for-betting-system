import { Router } from 'express';
import { TournamentController } from './tournament.controller';

export const tournamentRouter = Router();

tournamentRouter.get('/', TournamentController.getAll);
tournamentRouter.get('/:id', TournamentController.getOne);
tournamentRouter.post('/', TournamentController.create);
tournamentRouter.put('/:id', TournamentController.update);
tournamentRouter.delete('/:id', TournamentController.remove);
