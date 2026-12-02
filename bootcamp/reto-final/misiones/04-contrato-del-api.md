# Misión 4 — Contrato del API 📜 (semana 4)

> El frontend y otros sistemas confían en el contrato: códigos de estado, forma del JSON,
> formato de los errores. Si cambia sin aviso, algo se rompe lejos de aquí.

## Objetivo

Escribir tests de API con supertest (Express) o `TestClient` (FastAPI) que verifiquen el
contrato de `partida/ficha.md`: códigos, cuerpo y `Content-Type`.

## Lo que comprueba `./reto verificar`

- Tu suite del backend pasa con el código limpio.
- Hay un test que usa supertest o `TestClient`.
- Tus 2 mutantes de esta misión mueren.

> Las pistas se leen con `./reto pista N` (cuestan 10, 20 y 40 XP) y salen con los nombres
> de **tu** app. Aquí verás marcadores como `__ENTS__` en su lugar.

## Pistas

### Pista 1

Monta la app con el repositorio en memoria, sin BD: `createApp(createMemoryRepository([...]))` en
Express, `app.dependency_overrides[get_repository]` con `MemoryRepository` de `tests/fakes.py`
en FastAPI. Prueba cada fila del contrato: el caso feliz **y** cada error.

### Pista 2

Los mutantes de esta misión cambian códigos de estado o la forma de los errores.

### Pista 3

Express:

```javascript
import request from 'supertest';
import { expect, it } from 'vitest';
import { createApp } from '../src/app.js';
import { createMemoryRepository } from './memory-repository.js';

it('should respond 404 with detail for an unknown id', async () => {
  const res = await request(createApp(createMemoryRepository())).get('/api/__ENTS__/99');

  expect(res.status).toBe(404);
  expect(res.body).toEqual({ detail: '__ENT__ not found' });
});
```

FastAPI: un fixture `client` que hace `app.dependency_overrides[get_repository] = lambda: MemoryRepository()`
y devuelve `TestClient(app)`; luego `res = client.get("/api/__ENTS__/99")` y `assert res.status_code == 404`.
Revisa también 201 al crear, 422 con `detail` si se rompe una regla y 204 sin cuerpo al borrar.
