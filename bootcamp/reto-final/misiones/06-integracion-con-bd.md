# Misión 6 — Integración con BD 🗄️ (semana 6)

> El repositorio en memoria es cómodo, pero no es PostgreSQL. Los mutantes de esta misión
> viven en el repositorio real: solo los encuentras contra la BD de verdad.

## Objetivo

Escribir tests de integración del repositorio real contra la BD de `compose.yaml`.

## Lo que comprueba `./reto verificar`

- Tu suite del backend pasa con el código limpio (la BD la levanta `reto`).
- Hay un test que usa el repositorio real (`createDb` / `createKnexRepository` o `SqlRepository`).
- Tus 2 mutantes de esta misión mueren.

> Las pistas se leen con `./reto pista N` (cuestan 10, 20 y 40 XP) y salen con los nombres
> de **tu** app. Aquí verás marcadores como `__ENTS__` en su lugar.

## Pistas

### Pista 1

La conexión ya está configurada: `createDb()` (Express) y `get_engine()` (FastAPI) usan la BD de tu
ficha. Prueba el contrato del repositorio: crear, buscar por id, listar, borrar, y también lo que
**no** existe. Cada test debe crear sus propios datos y mirar solo los suyos: la misma tabla la
usan tus E2E y... alguien más en la misión final.

### Pista 2

Los mutantes de esta misión tocan las consultas del repositorio real.

### Pista 3

Express:

```javascript
import { afterAll, beforeAll, expect, it } from 'vitest';
import { createDb, createKnexRepository, ensureSchema } from '../src/repository.js';

const db = createDb();
const repository = createKnexRepository(db);
beforeAll(() => ensureSchema(db));
afterAll(() => db.destroy());

it('should return null for an id that does not exist', async () => {
  await repository.create({ __C1__: `Int ${Date.now()}`, __C2__: 'Prueba', __C3__: 1 });
  expect(await repository.findById(2_000_000_000)).toBeNull();
});
```

FastAPI: un fixture que abre `Session(get_engine())` y entrega `SqlRepository(session)`. Prueba también
que `delete` de un id inexistente devuelve `False` y que `find_all` respeta el orden de creación
comparando las posiciones de **tus** ids, no el largo de la lista.
