import { Request, Response, NextFunction } from 'express';
import services from '../services';
import { catched_Handler } from './utils';
import z, { ZodError } from 'zod';

export const signUp = catched_Handler((req: Request, res: Response, next: NextFunction) => {
  const signUpForm = req.body;

  // use signUp service to create User
  services.users
    .signUp(signUpForm)
    .then((userId) => {
      return res.status(201).json({ uid: userId, ...signUpForm });
    })
    .catch((err) => {
      if (err instanceof ZodError) {
        res.status(400).json({
          error_code: 'invalid_input',
          message: 'form must be valid',
          details: z.formatError(err),
        });
      } else next(err);
    });
});
