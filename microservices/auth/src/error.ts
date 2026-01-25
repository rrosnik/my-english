import { NextFunction, Request, Response } from 'express';

export const handlerError = (err: unknown, req: Request, res: Response, _next: NextFunction) => {
  console.log('Error Handler:', err);
  if (err instanceof Error) {
    let message = err.message;
    try {
      message = JSON.parse(err.message);
    } catch {
      // do nothing
    }

    return res.json({
      status: 'error',
      message: message || 'Internal Server Error',
    });
  }
  return res.json({
    status: 'error',
  });
};
