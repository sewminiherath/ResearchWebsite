import knex from 'knex';
import path from 'path';

const config = {
  client: 'sqlite3',
  connection: {
    filename: process.env.DATABASE_URL || './database.sqlite'
  },
  useNullAsDefault: true,
  migrations: {
    directory: path.join(__dirname, 'migrations')
  }
};

export const db = knex(config);
