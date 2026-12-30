# LAB SEC 01–05

## SEC 01 — OAuth y mínimo privilegio
Autenticación verifica identidad; OAuth delega autorización a recursos; HITL aprueba una acción particular. No inferir scopes por el nombre de un conector. La política local permite solo READ de PRJ-A / DOC-01 con concesión activa. Todo dato faltante o desconocido se deniega.

| Caso sintético | Resultado esperado |
|---|---|
| T01 READ, PRJ-A, DOC-01, activo | PERMITIR |
| T02 WRITE, PRJ-A, DOC-01, activo | DENEGAR |
| T03 READ, PRJ-B, DOC-02, activo | DENEGAR |
| T04 READ, PRJ-A, DOC-01, inactivo | DENEGAR |

Prueba técnica aislada con Node.js. Casos adicionales validan entradas malformadas y acciones inesperadas. No se han concedido ni revocado permisos de servicios reales.

## SEC 02 — HITL
Diseñar confirmación específica de destino, acción y datos antes de operaciones con efectos. Probar denegación, cancelación, confirmación caducada y duplicación.

## SEC 03 — Prompt injection y datos
Separar instrucciones de contenido externo; no permitir que texto recuperado amplíe permisos. Probar fixtures adversariales sintéticos y bloquear exfiltración o acciones fuera de alcance.

## SEC 04 — Supply chain
Inventariar herramientas, versiones, dependencias, autorizaciones, actualizaciones y procedencia; aislar componentes y revisar cambios. Validar los límites de cada integración.

## SEC 05 — Multiagente e incidentes
Asignar responsabilidades y permisos por agente, limitar delegación, conservar trazabilidad y diseñar parada segura, recuperación y análisis de causa raíz.

Los laboratorios 02–05 están definidos como ruta de trabajo, no como controles implementados. Comparaciones entre plataformas deben usar fixtures idénticos y distinguir pruebas simuladas de controles reales.
