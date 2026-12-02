import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    // Los tests de integración (misión 6) usan esta BD: la de compose.yaml
    env: {
      DATABASE_URL: process.env.DATABASE_URL ?? 'postgres://reto:reto@localhost:__PORT_DB__/__ENTS__',
    },
    // Los tests de integración comparten la BD: un archivo a la vez
    fileParallelism: false,
    coverage: {
      // Se mide la lógica de negocio. Quedan fuera el arranque y el notificador,
      // que representa un servicio externo.
      include: ['src/**'],
      exclude: ['src/server.js', 'src/notifier.js'],
    },
  },
});
