import 'dotenv/config';
import postgres from '@prisma/orm-postgres/runtime';
import { contractFromJson } from '@prisma/orm-postgres/static';
import type { Contract } from './contract.d.js';
import contractJson from './contract.json' with { type: 'json' };

export const contract = contractFromJson<Contract>(contractJson);

const globalForDb = globalThis as unknown as {
  db: ReturnType<typeof postgres<Contract>> | undefined;
};  //Verifica se já existe uma instância do banco de dados no contexto global e serve para evitar a criação de múltiplas instâncias do banco de dados durante o desenvolvimento, especialmente em ambientes de hot-reloading.

export const db = 
  globalForDb.db ??
  postgres({
    contract,
    url: process.env['DATABASE_URL']!,
  });


  if (process.env.NODE_ENV !== 'production') globalForDb.db = db;  //Se não estiver em produção, atribui a instância do banco de dados ao contexto global para reutilização em hot-reloading.
