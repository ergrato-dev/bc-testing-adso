# Jefe final — El mutante fantasma 👻 (semanas 1 a 8)

> Producción no es tu equipo: el API a veces tarda y la BD la comparten muchas personas.
> El fantasma trae ese mundo a tu suite. Si tus tests dependen de la suerte, caen.

## Cómo se juega

1. Supera las misiones 6 y 7.
2. `./reto jefe` libera al fantasma y arranca el reloj.
3. `./reto verificar` lanza la batalla: con el fantasma suelto, tu suite del backend y tus E2E
   deben pasar **5 rondas seguidas**. Si una ronda falla, lee el log que indica, corrige y
   vuelve a verificar.

Con el fantasma suelto:

- Cada respuesta del API tarda entre 0 y 1.2 s, al azar.
- Aparecen registros nuevos en tu tabla cada poco tiempo, mientras corren tus tests.

Ninguna de las dos cosas es un defecto de la app. Si un test falla por ellas, el problema
está en el test.

Menos de 20 minutos entre `./reto jefe` y la victoria: insignia ⚡ Relámpago (+50 XP).

> Las pistas se leen con `./reto pista N` (cuestan 10, 20 y 40 XP) y salen con los nombres
> de **tu** app. Aquí verás marcadores como `__ENTS__` en su lugar.

## Pistas

### Pista 1

Repasa la teoría de la semana 7 (flaky o defecto) y la de datos de la semana 6. ¿Algún test
cuenta cuántos registros hay? ¿Alguno espera un tiempo fijo en lugar de esperar una condición?
¿Alguno da por hecho que la tabla está vacía?

### Pista 2

Patrones que el fantasma rompe: `toHaveLength(n)` o `toHaveCount(n)` sobre la lista completa,
`waitForTimeout`, comparar la lista entera con `toEqual`, depender del primer o último elemento,
y probar el estado vacío contra la BD real en lugar de con `page.route`.

### Pista 3

Arreglos: valores únicos en cada test (`Date.now()`), aserciones sobre **tus** registros
(`toContainText(valor)`, posiciones de tus ids), aserciones web que esperan solas
(`await expect(...).toBeVisible()`) y estados vacíos o de error con `page.route`. Para ensayar
sin el fantasma: `cd e2e && pnpm exec playwright test --repeat-each=5`.
