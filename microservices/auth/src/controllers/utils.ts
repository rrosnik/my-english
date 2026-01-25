import { RequestHandler } from 'express';

/**
 * it is a helper funciton which catches errors in controllers and passes them to next()
 */
export const catched_Handler = (controller: RequestHandler): RequestHandler => {
  return (req, res, next) => {
    try {
      controller(req, res, next);
    } catch (error) {
      next(error);
    }
  };
};
