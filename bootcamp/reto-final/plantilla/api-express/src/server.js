import { createApp } from './app.js';
import { createDb, createKnexRepository, ensureSchema } from './repository.js';
import { createLogNotifier } from './notifier.js';

const db = createDb(process.env.DATABASE_URL ?? 'postgres://reto:reto@localhost:__PORT_DB__/__ENTS__');
await ensureSchema(db);

const port = Number(process.env.PORT ?? __PORT_API__);
createApp(createKnexRepository(db), createLogNotifier()).listen(port, () => {
  console.log(`API de __ENTS__ escuchando en http://localhost:${port}`);
});
