import { Router } from 'express';
import controllers from '../controllers';

export const router = Router();

router.post('/signup', controllers.users.signUp);
