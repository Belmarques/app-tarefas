import { app } from './app';
import { env } from './env/env';

app.listen({ port: env.PORT }, (err) => {
  if (err) {
    console.error(err);
  }
  console.log('Server listening on http://localhost:3333');
});
