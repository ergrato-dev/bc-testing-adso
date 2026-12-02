// Repositorio real sobre PostgreSQL con Knex.
import knex from 'knex';
import pg from 'pg';

// pg entrega los BIGINT como texto; los ids de la app caben de sobra en un Number
pg.types.setTypeParser(pg.types.builtins.INT8, Number);

export function createDb(connection = process.env.DATABASE_URL) {
  return knex({ client: 'pg', connection });
}

export async function ensureSchema(db) {
  if (await db.schema.hasTable('__ENTS__')) return;
  await db.schema.createTable('__ENTS__', (table) => {
    table.increments('id');
    table.string('__C1__').notNullable();
    table.string('__C2__').notNullable();
    table.integer('__C3__').notNullable();
  });
}

export function createKnexRepository(db) {
  return {
    findAll: () => db('__ENTS__').select().orderBy('id'),
    findById: async (id) => (await db('__ENTS__').where({ id }).first()) ?? null,
    async create(data) {
      const [{ id }] = await db('__ENTS__').insert(data, ['id']);
      return db('__ENTS__').where({ id }).first();
    },
    delete: async (id) => (await db('__ENTS__').where({ id }).del()) > 0,
  };
}
