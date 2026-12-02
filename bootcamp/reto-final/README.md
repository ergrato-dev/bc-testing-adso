# 🧟 Reto final — Cazamutantes

[⬅️ Volver al bootcamp](../../README.md)

> Alguien metió **mutantes** en el código de tu sistema: cambios pequeños que lo rompen sin que
> nadie lo note. Un `>` que debía ser `>=`, un 201 que ahora es 200, un aviso que ya no se envía.
> Solo una buena suite de tests los delata. Tienes **3.5 horas** para escribirla, eliminarlos a
> todos... y sobrevivir al mutante fantasma.

🎬 **Presentación para el arranque:** abre [`presentacion.html`](presentacion.html) en el navegador
(flechas para avanzar, `F` pantalla completa).

Reto **individual** y **formativo** de cierre de trimestre. Repasa las semanas 1 a 8 sobre una app
que se genera con **tu dominio**, el que te asignó el instructor: tú eliges la entidad principal y
sus campos, y con eso se crean el API, el frontend y la BD.

## 🎮 Cómo se juega

- `./reto iniciar "<tu dominio>"` te pregunta la entidad, sus tres campos, el valor máximo del
  campo numérico y el backend (Express o FastAPI). Genera tu app en `partida/`, sin tests. La
  combinación de dominio y entidad decide **qué mutantes te tocan**: dos por misión, distintos a
  los de tus compañeros.
- Escribe tests en tu app. Cada misión tiene su enunciado en [`misiones/`](misiones/).
- `./reto verificar` corre tu suite primero con el código limpio (debe pasar) y luego contra cada
  mutante: si algún test falla con el mutante, **lo eliminas** y ganas 50 XP.
- ¿Atascado? `./reto pista <N>` muestra la siguiente pista (10, 20 y 40 XP). La segunda te dice
  qué hace cada uno de tus mutantes. Úsalas sin miedo: el objetivo es avanzar.
- El marcador web se actualiza solo: abre `partida/marcador/index.html` en el navegador.

## ✅ Requisitos

- Una terminal bash: Linux, WSL2 o macOS con coreutils (`brew install coreutils`). En Windows sin
  WSL, usa Git Bash.
- Docker con Compose v2, Node 22+, pnpm y `curl`. Para FastAPI, también `uv`.
- Haber hecho las recetas de las semanas 1 a 8: el reto usa las mismas herramientas y la misma
  arquitectura que la app de referencia.
- Red para instalar dependencias, o el almacén de pnpm y la caché de uv con las versiones de la
  app de referencia (si ya hiciste las recetas, las tienes).

## 🚀 Empezar

```bash
cd bootcamp/reto-final
./reto iniciar "Mi dominio"     # pregunta entidad, campos, máximo y backend
cat partida/ficha.md            # tu contrato del API, puertos y comandos
./reto verificar                # punto de partida: 0 XP
```

Tus tests van en `partida/api/tests/`, `partida/front/tests/` y `partida/e2e/tests/`. Los comandos
de `reto` se corren desde `bootcamp/reto-final/`.

> No edites el código de la app (`partida/api/src` o `partida/api/app`, y `partida/front/src`): es el código
> limpio sobre el que `reto` siembra los mutantes. Tu trabajo son los tests.

## 🗺️ Misiones

| # | Misión | Semana | Suite que caza | XP |
|:---:|---|:---:|---|:---:|
| 1 | [Primer E2E](misiones/01-primer-e2e.md) | 1 | E2E | 100 |
| 2 | [Unitarias y cobertura](misiones/02-unitarias-y-cobertura.md) | 2 | Backend | 100 |
| 3 | [Componentes](misiones/03-componentes.md) | 3 | Front | 100 |
| 4 | [Contrato del API](misiones/04-contrato-del-api.md) | 4 | Backend | 100 |
| 5 | [Dobles de prueba](misiones/05-dobles-de-prueba.md) | 5 | Backend | 100 |
| 6 | [Integración con BD](misiones/06-integracion-con-bd.md) | 6 | Backend | 100 |
| 7 | [Playwright a fondo](misiones/07-playwright-a-fondo.md) | 7 | E2E | 100 |
| 8 | [CI completo](misiones/08-ci-completo.md) | 8 | Workflow y umbrales | 100 |
| 👻 | [Jefe final: el mutante fantasma](misiones/09-jefe-final.md) | 1-8 | Backend + E2E, 5 rondas | 200 |

Las misiones se pueden hacer en cualquier orden. El jefe aparece cuando superas la 6 y la 7.

### ⏱️ Ritmo sugerido (3.5 h)

| Tramo | Misiones |
|---|---|
| 0:00 – 0:15 | `iniciar`, leer la ficha, levantar backend y front |
| 0:15 – 1:15 | 1, 2, 4 |
| 1:15 – 2:15 | 3, 5, 6 |
| 2:15 – 3:00 | 7, 8 |
| 3:00 – 3:30 | Jefe final e informe |

## 🏅 Niveles e insignias

| XP | Nivel |
|---:|---|
| 0 | Aprendiz de laboratorio |
| 250 | Cazador de bugs |
| 500 | Domador de mutantes |
| 800 | Exterminador |
| 1000 | Leyenda QA |

Cada misión superada da su insignia. Además: **🎯 Francotirador** (3 misiones sin pistas) y
**⚡ Relámpago** (jefe en menos de 20 minutos, +50 XP).

## 📦 Entrega

```bash
./reto informe      # genera informe-<slug>.md
```

Entrega `informe-<slug>.md` al instructor. Incluye tu XP, las misiones y su hora, las pistas
usadas, las insignias y una **huella** de cada archivo de test, y lleva un **sello**. Si
editas el informe a mano, el sello deja de ser válido. Si dos informes tienen archivos de test
idénticos, el instructor conversa con sus autores.

Evaluación formativa: [rúbrica](rubrica-evaluacion.md).

## 🧹 Al terminar

```bash
./reto borrar       # apaga y borra la BD y la carpeta partida/
```
