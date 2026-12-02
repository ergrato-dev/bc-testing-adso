# Misión 3 — Componentes 🧩 (semana 3)

> El formulario y la lista también tienen reglas: qué mensaje se muestra, cuándo se envía,
> qué pasa después de guardar. React Testing Library las prueba sin navegador ni backend.

## Objetivo

Escribir en `front/tests/` tests de componentes para el formulario y para `App`.

## Lo que comprueba `./reto verificar`

- Tu suite del front (`cd front && pnpm test`) pasa con el código limpio.
- Hay al menos un test con `render()`.
- Tus 2 mutantes de esta misión mueren.

> Las pistas se leen con `./reto pista N` (cuestan 10, 20 y 40 XP) y salen con los nombres
> de **tu** app. Aquí verás marcadores como `__ENTS__` en su lugar.

## Pistas

### Pista 1

Busca los elementos como los encuentra una persona: `getByLabelText`, `getByRole('button', { name })`,
`findByRole('alert')`. Interactúa con `userEvent`. Para el formulario, el envío es un `vi.fn()`
que pasas como `onSubmit`. Para `App`, reemplaza el cliente HTTP con `vi.mock('../src/api.js')`.

### Pista 2

Los mutantes de esta misión tocan el comportamiento del formulario o de la lista.

### Pista 3

```javascript
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import __ENT_P__Form from '../src/__ENT_P__Form.jsx';

it('should not submit and show the message when __C1__ is empty', async () => {
  const user = userEvent.setup();
  const onSubmit = vi.fn();
  render(<__ENT_P__Form onSubmit={onSubmit} />);

  await user.type(screen.getByLabelText('__L2__'), 'Dos');
  await user.type(screen.getByLabelText('__L3__'), '1');
  await user.click(screen.getByRole('button', { name: 'Guardar' }));

  expect(screen.getByRole('alert')).toHaveTextContent('__L1__ es obligatorio');
  expect(onSubmit).not.toHaveBeenCalled();
});
```

Para `App`: `vi.mock('../src/api.js')` y luego `fetch__ENTS_P__.mockResolvedValue([])` antes de
`render(<App />)`. Comprueba el estado vacío, la lista con los tres campos y el aviso de error.
