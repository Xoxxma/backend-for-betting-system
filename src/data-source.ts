// src/data-source.ts
import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { Tournament } from './tournaments/tournament.entity';
import { Match } from './matches/match.entity';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST ?? 'localhost',
  port: Number(process.env.DB_PORT ?? 5432),
  username: process.env.DB_USER ?? 'walter',
  password: process.env.DB_PASSWORD ?? 'white',
  database: process.env.DB_NAME ?? 'boilerplate',
  synchronize: true, // для учебного проекта можно, вместо миграций
  logging: false,
  entities: [Tournament, Match],
  migrations: [],
  subscribers: [],
});
