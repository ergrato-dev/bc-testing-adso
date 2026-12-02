# Misión 5 — Dobles de prueba 🎭 (semana 5)

> Al crear un registro, el servicio avisa a un notificador (en producción sería un correo o
> un servicio externo). ¿Cómo pruebas un aviso sin enviarlo de verdad? Con un doble.

## Objetivo

Probar la colaboración entre el servicio y el notificador con un mock o un stub: que se
notifique, con qué datos, y qué pasa si el notificador falla.

## Lo que comprueba `./reto verificar`

- Tu suite del backend pasa con el código limpio.
- Hay un doble de prueba (`vi.fn`, `vi.spyOn`, `mocker`, `Mock`...).
- Tus 2 mutantes de esta misión mueren.

> Las pistas se leen con `./reto pista N` (cuestan 10, 20 y 40 XP) y salen con los nombres
> de **tu** app. Aquí verás marcadores como `__ENTS__` en su lugar.

## Pistas

### Pista 1

Crea el servicio directamente con un repositorio en memoria y un notificador falso. Un **mock**
verifica la llamada (`toHaveBeenCalledWith`, `assert_called_once_with`). Un **stub** que lanza un
error sirve para probar el camino de falla. Lee la regla en `ficha.md`: si el notificador falla,
el registro se guarda igual.

### Pista 2

Los mutantes de esta misión tocan la llamada al notificador.

### Pista 3

Express:

```javascript
const notifier = { __ENT__Created: vi.fn() };
const service = create__ENTS_P__Service(createMemoryRepository(), notifier);

const created = await service.create({ __C1__: 'Uno', __C2__: 'Dos', __C3__: 1 });

expect(notifier.__ENT__Created).toHaveBeenCalledExactlyOnceWith(created);
```

Para la falla: `vi.fn().mockRejectedValue(new Error('caído'))` y comprueba que `create` termina bien
y el registro quedó en el repositorio. FastAPI: `notifier = mocker.Mock()`,
`notifier.__ENT___created.assert_called_once_with(created)` y `side_effect = RuntimeError("caído")`.
