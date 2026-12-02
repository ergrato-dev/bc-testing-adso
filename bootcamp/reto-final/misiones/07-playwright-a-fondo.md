# Misión 7 — Playwright a fondo 🕹️ (semana 7)

> Hay defectos que solo aparecen cuando la red va lenta o el API falla. Para encontrarlos,
> Playwright controla la red: retrasa, cambia o inventa respuestas.

## Objetivo

Escribir E2E que usen `page.route` para provocar tiempos y errores de red, y prueben cómo
reacciona la interfaz.

## Lo que comprueba `./reto verificar`

- Tu suite E2E pasa con el código limpio.
- Hay un test con `page.route`.
- Tus 2 mutantes de esta misión mueren.

> Las pistas se leen con `./reto pista N` (cuestan 10, 20 y 40 XP) y salen con los nombres
> de **tu** app. Aquí verás marcadores como `__ENTS__` en su lugar.

## Pistas

### Pista 1

Repasa la receta de la semana 7: doble clic con el POST lento, guardar mientras la lista
carga y estado de error con una respuesta inventada (`route.fulfill`). Para retrasar una
respuesta de forma realista, **primero** pide la respuesta real (`route.fetch()`), **después**
espera y por último entrégala (`route.fulfill({ response })`).

### Pista 2

Los mutantes de esta misión solo se notan con ciertos tiempos o con fallas de red.

### Pista 3

```javascript
async function retrasar(page, method, ms) {
  await page.route('**/api/__ENTS__', async (route) => {
    if (route.request().method() !== method) return route.fallback();
    const response = await route.fetch();
    await new Promise((r) => setTimeout(r, ms));
    await route.fulfill({ response });
  });
}

test('should send only one POST on double click', async ({ page }) => {
  await retrasar(page, 'POST', 500);
  const posts = [];
  page.on('request', (r) => r.method() === 'POST' && posts.push(r));
  // ... llena el formulario con un valor único, haz dblclick() en Guardar,
  // espera a que aparezca en la lista y comprueba expect(posts).toHaveLength(1)
});
```

Error de carga: `page.route('**/api/__ENTS__', (route) => route.fulfill({ status: 500, body: '{}' }))`
antes de `page.goto('/')`, y espera `getByRole('alert')`.
