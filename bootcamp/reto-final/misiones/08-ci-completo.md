# Misión 8 — CI completo 🏭 (semana 8)

> Una suite que solo corre en tu equipo protege poco. El CI la corre en cada push, con su
> propia BD, y no deja pasar un umbral roto.

## Objetivo

Escribir `partida/.github/workflows/ci.yml` con toda la suite, y subir el umbral del front.

## Lo que comprueba `./reto verificar`

- El workflow tiene `services:` con `postgres`, corre los tests del backend (`pnpm test` o
  `pytest`), los E2E (`playwright`) y sube artefactos (`upload-artifact`).
- No usa `continue-on-error: true` ni acciones sin versión fija (`@main`, `@master`, `@latest`).
- `front/vite.config.js` tiene umbral de líneas ≥ 80 y la suite del front lo cumple.
- El umbral del backend (misión 2) se sigue cumpliendo.

Esta misión no tiene mutantes: da 100 XP al cumplir lo anterior.

> Las pistas se leen con `./reto pista N` (cuestan 10, 20 y 40 XP) y salen con los nombres
> de **tu** app. Aquí verás marcadores como `__ENTS__` en su lugar.

## Pistas

### Pista 1

Toma como modelo el workflow de la app de referencia (`.github/workflows/referencia.yml` en la
raíz del repo del bootcamp) y la receta de la semana 8. Tu partida tiene un solo backend: un
solo job alcanza.

### Pista 2

Orden de los pasos: checkout, pnpm y node (y uv si es FastAPI), tests del backend, tests del front,
arrancar el backend en segundo plano, instalar Playwright con chromium, esperar al API con
`curl --retry`, E2E y, si algo falla, subir el reporte de Playwright y el log del backend.
La BD del job debe usar el mismo usuario, base y puerto que `compose.yaml`.

### Pista 3

```yaml
    services:
      postgres:
        image: postgres:18-alpine
        env:
          POSTGRES_USER: reto
          POSTGRES_PASSWORD: reto
          POSTGRES_DB: __ENTS__
        ports:
          - "__PORT_DB__:5432"
        options: >-
          --health-cmd "pg_isready -U reto -d __ENTS__"
          --health-interval 2s
          --health-retries 15
```

Y al final:

```yaml
      - uses: actions/upload-artifact@v7.0.1
        if: failure()
        with:
          name: reportes
          path: |
            e2e/playwright-report/
            api/api.log
```
