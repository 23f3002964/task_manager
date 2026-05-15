import sqlite3 from 'sqlite3';
import { open, Database } from 'sqlite3';
import path from 'path';

const dbPath = path.join(__dirname, '../../tasks.db');

export const getDatabase = async (): Promise<Database> => {
  return new Promise((resolve, reject) => {
    const db = new sqlite3.Database(dbPath, (err) => {
      if (err) {
        reject(err);
        return;
      }
      resolve(db as any);
    });
  });
};

export const db = sqlite3.verbose().cached ? sqlite3.Database : sqlite3.Database;
