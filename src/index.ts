// src/index.ts
import 'reflect-metadata';
import express from 'express';
import { AppDataSource } from './data-source';
import { tournamentRouter } from './tournaments/tournament.router';
import { matchRouter } from './matches/match.router';

const PORT = process.env.PORT || 4001;

const app = express();
app.use(express.json());

app.use('/tournaments', tournamentRouter);
app.use('/matches', matchRouter);

AppDataSource.initialize()
  .then(() => {
    console.log('Data Source has been initialized');
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Error during Data Source initialization', error);
  });
