import express from 'express';
import { router } from './routers';
import { handlerError } from './error';

const app = express();

app.use(express.json());

app.use('/', router);

app.use(handlerError);
app.listen(3000, () => {
  console.log('Auth service running on port 3000');
});
