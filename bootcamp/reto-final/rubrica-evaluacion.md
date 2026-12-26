# Rúbrica — Reto final "Cazamutantes"

[⬅️ Volver al reto](README.md)

Evaluación **formativa**: el reto no suma a la nota. Sirve para que el aprendiz y el instructor
vean qué capas de la suite están firmes al cierre del trimestre y cuáles reforzar.

<!-- uso-ia:inicio -->
> [!IMPORTANT]
> **Condición para evaluar:** la entrega incluye `USO-IA.md` completo, según la
> [política de uso de IA](../../docs/uso-de-ia.md). Si falta, se devuelve sin nota y se puede corregir una vez. Ocultar
> el uso de IA se trata como plagio. Declararlo no baja la nota.
<!-- uso-ia:fin -->

## Capas y evidencias

| Capa (semana) | Misiones | Evidencia en el informe |
|---|---|---|
| E2E con Playwright (1 y 7) | 1, 7 | Mutantes de interfaz eliminados; manejo de red con `page.route` |
| Unitarias y cobertura (2) | 2 | Mutantes de reglas eliminados con valores límite; umbral ≥ 80 % |
| Componentes con React Testing Library (3) | 3 | Mutantes del formulario y la lista eliminados |
| Contrato del API (4) | 4 | Mutantes de códigos y formato de error eliminados |
| Dobles de prueba (5) | 5 | Mutantes del notificador eliminados con mocks o stubs |
| Integración con BD real (6) | 6 | Mutantes del repositorio eliminados contra PostgreSQL |
| CI completo (8) | 8 | Workflow con BD como servicio, E2E y artefactos; umbrales en front y backend |
| Suite estable (6, 7 y 8) | Jefe | 5 rondas en verde con latencia y datos ajenos |

## Niveles de desempeño

| Nivel | Qué muestra el informe | Lectura formativa |
|---|---|---|
| **Destacado** | 8 misiones y jefe vencido | La suite resiste mutantes y condiciones reales |
| **Adecuado** | Al menos 6 misiones y 10 mutantes eliminados | Reforzar las capas de las misiones pendientes |
| **En desarrollo** | Menos de 6 misiones | Repetir las recetas de las semanas con misiones pendientes |

Las pistas usadas no bajan el nivel: indican dónde conviene reforzar.

## Revisión del instructor

1. `./reto sello informe-<slug>.md`: el sello debe ser válido.
2. El dominio del informe es el que asignó el instructor, y la entidad y los campos tienen
   sentido en ese dominio.
3. `./reto comparar informe-*.md` con todos los informes del grupo: lista los archivos de test
   idénticos entre aprendices. Si aparece alguno, se conversa con sus autores.
4. Retroalimentación: un punto fuerte y una capa a reforzar, con la misión que lo muestra.
