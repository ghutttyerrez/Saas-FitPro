
import express from 'express';
import type { User } from '@fit-pro/shared-types';

const app = express();
const port = 3000;

app.get('/', (req, res) => {
  const user: User = { id: 1, name: 'Jeferson', email: 'jeferson@example.com' };
  res.send(`Hello World! User: ${user.name}`);
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
