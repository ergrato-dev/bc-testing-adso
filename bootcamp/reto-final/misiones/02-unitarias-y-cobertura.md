# Misión 2 — Unitarias y cobertura 🔬 (semana 2)

> Las reglas de negocio viven en el servicio. Ahí los bugs se esconden en los bordes: el
> máximo exacto, el cero, los espacios en blanco.

## Objetivo

Escribir tests unitarios del servicio (`api/src/<plural>-service.js` o `api/app/service.py`) con
el patrón AAA, y configurar un **umbral de cobertura de líneas ≥ 80 %**.

## Lo que comprueba `./reto verificar`

- Tu suite del backend pasa con el código limpio.
- Tus 2 mutantes de esta misión mueren.
- Hay un umbral de líneas ≥ 80: `thresholds` en `api/vitest.config.js` (Express) o
  `fail_under` en `[tool.coverage.report]` de `api/pyproject.toml` (FastAPI), y la suite lo cumple.

> Las pistas se leen con `./reto pista N` (cuestan 10, 20 y 40 XP) y salen con los nombres
> de **tu** app. Aquí verás marcadores como `__ENTS__` en su lugar.

## Pistas

### Pista 1

Diseña los casos con valores límite (semana 2): para un rango de 0 a máximo, prueba -1, 0, el
máximo y el máximo + 1. Para los textos, prueba vacío, solo espacios y con espacios alrededor.
La función de validación se puede probar sola, sin repositorio ni notificador.

### Pista 2

Los mutantes de esta misión tocan las reglas de validación del servicio.

### Pista 3

Express (`api/tests/service.test.js`):

```javascript
import { expect, it } from 'vitest';
import { MAX___C3_U__, validate__ENT_P__, ValidationError } from '../src/__ENTS__-service.js';

const valid = { __C1__: 'Uno', __C2__: 'Dos', __C3__: 1 };

it('should accept the maximum __C3__', () => {
  expect(validate__ENT_P__({ ...valid, __C3__: MAX___C3_U__ }).__C3__).toBe(MAX___C3_U__);
});

it('should reject a negative __C3__', () => {
  expect(() => validate__ENT_P__({ ...valid, __C3__: -1 })).toThrow(ValidationError);
});
```

Umbral: dentro de `coverage` agrega `thresholds: { lines: 80, branches: 80, functions: 80, statements: 80 }`.

FastAPI (`api/tests/test_service.py`): importa `validate___ENT__` y `MAX___C3_U__` de `app.service`
y usa `pytest.raises(ValidationError)`. Umbral: agrega al final de `pyproject.toml`
`[tool.coverage.report]` con `fail_under = 80`.
