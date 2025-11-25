import { Request, Response, NextFunction } from 'express';
import validator from 'validator';
import { AppError } from '../../../errors/AppError';

export function validatorCreateTournament(
  req: Request,
  _res: Response,
  next: NextFunction,
): void {
  const { name, prizePool } = req.body;

  // name обязателен и не пустой
  if (!name || validator.isEmpty(String(name).trim())) {
    return next(new AppError('Tournament name is required', 400));
  }


  if (
    prizePool !== undefined &&
    !validator.isInt(String(prizePool), { min: 0 })
  ) {
    return next(
      new AppError('prizePool must be a non-negative integer', 400),
    );
  }

  return next();
}
