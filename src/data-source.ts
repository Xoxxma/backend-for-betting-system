import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { Tournament } from './tournaments/tournament.entity';
import { Match } from './matches/match.entity';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: 'localhost',
  port: 5435,          
  username: 'walter',
  password: 'white',
  database: 'boilerplate',
  synchronize: true,   
  logging: true,
  entities: [Tournament, Match],
  migrations: [],
  subscribers: [],
});
