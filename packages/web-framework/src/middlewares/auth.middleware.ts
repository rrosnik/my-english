import { Request, Response, NextFunction } from 'express';

type AppConfig = {
  // Define any options needed for the auth middleware
  role: string;
};

export const authMiddleware = (authOptions: AppConfig): ((req: Request, res: Response, next: NextFunction) => void) => {
  return (req, res, next) => {
    // checks based on options.role
    console.log(`Authenticating for role: ${authOptions.role}`);
    // Authentication logic here
    next();
  };
};
