import express from 'express';

export const setUpApp = () => {
  const app = express();
  return {
    ...app,
    /** Middleware to parse JSON bodies */
    useJsonMiddleware: () => {
      app.use(express.json());
    },
  };
};

export * as middlewares from './middlewares';
