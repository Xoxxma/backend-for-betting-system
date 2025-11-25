import { Router } from 'express';
import { TournamentController } from './tournament.controller';
import { validatorCreateTournament } from '../middleware/validation/tournament/validatorCreateTournament';

export const tournamentRouter = Router();

tournamentRouter.get('/', TournamentController.getAll);
tournamentRouter.get('/:id', TournamentController.getOne);

// сначала middleware-валидация, потом контроллер
tournamentRouter.post('/', validatorCreateTournament, TournamentController.create);

tournamentRouter.put('/:id', TournamentController.update);
tournamentRouter.delete('/:id', TournamentController.remove);
