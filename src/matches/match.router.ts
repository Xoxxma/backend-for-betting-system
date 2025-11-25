import { Router } from 'express';
import { MatchController } from './match.controller';

export const matchRouter = Router();

matchRouter.get('/', MatchController.getAll);
matchRouter.get('/:id', MatchController.getOne);
matchRouter.post('/', MatchController.create);
matchRouter.put('/:id', MatchController.update);
matchRouter.delete('/:id', MatchController.remove);
