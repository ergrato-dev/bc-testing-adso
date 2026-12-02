# Misión 1 — Primer E2E 🎬 (semana 1)

> Primero lo primero: ¿la app hace lo que promete a quien la usa? Un E2E con Playwright lo
> comprueba de punta a punta, del navegador a la BD.

## Objetivo

Escribir en `e2e/tests/` un test E2E que registre un elemento de tu entidad desde el
formulario y compruebe que aparece en la lista **con sus tres campos**.

## Lo que comprueba `./reto verificar`

- Tu suite E2E pasa con el código limpio.
- Tus 2 mutantes de esta misión mueren: con cada uno, al menos un E2E falla.

> Las pistas se leen con `./reto pista N` (cuestan 10, 20 y 40 XP) y salen con los nombres
> de **tu** app. Aquí verás marcadores como `__ENTS__` en su lugar.

## Pistas

### Pista 1

Levanta la BD y el backend (comandos en `partida/ficha.md`) y córrelo con `cd e2e && pnpm test`.
Busca los campos por su etiqueta (`page.getByLabel`), el botón por su rol y nombre, y la lista
por su rol `list` y su nombre accesible. Usa un valor único (por ejemplo, con `Date.now()`) para
encontrar **tu** registro aunque la BD tenga otros.

### Pista 2

Los mutantes de esta misión rompen lo que ve la persona usuaria al registrar: que el registro
llegue al API, que aparezca en la lista y que se muestren todos sus campos.

### Pista 3

```javascript
import { expect, test } from '@playwright/test';

test('should register a __ENT__ and show it in the list', async ({ page }) => {
  const valor = `E2E ${Date.now()}`;
  await page.goto('/');

  await page.getByLabel('__L1__').fill(valor);
  await page.getByLabel('__L2__').fill('Prueba');
  await page.getByLabel('__L3__').fill('1');
  await page.getByRole('button', { name: 'Guardar' }).click();

  await expect(page.getByRole('list', { name: '__ENTS_D__' })).toContainText(`${valor} — Prueba (1)`);
});
```
