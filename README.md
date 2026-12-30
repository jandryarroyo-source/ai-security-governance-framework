# AI Security & Governance Framework

An applied framework for designing, testing and governing AI agents with least privilege, human oversight and evidence-based security gates.

**Autora / Author:** Alejandra Arroyo Uribe  
**Origen:** GPT Agent Factory / LAB SEC, marco V1.0 del 25-12-2026.  
**Estado:** Edición pública inicial con documentación y ejercicio técnico local, no certificación ni implementación productiva.

## Laboratorios
| LAB | Enfoque | Estado en este repositorio |
|---|---|---|
| SEC 01 | OAuth, permisos y mínimo privilegio | Ejercicio local implementado y probado |
| SEC 02 | Human-in-the-Loop | Diseño y criterios |
| SEC 03 | Prompt injection y gobernanza de datos | Diseño y criterios |
| SEC 04 | Supply chain: skills, plugins y MCP | Diseño y criterios |
| SEC 05 | Multiagente, auditoría e incidentes | Diseño y criterios |

## Ejecutar pruebas

```sh
node --test tests/authorization.test.mjs
```

Seis pruebas automatizadas del ejercicio sintético SEC 01. No realiza llamadas a servicios externos ni modifica permisos OAuth reales. Una negativa del modelo no demuestra una denegación técnica del proveedor.

## Documentación
- [Framework y Security Gate](docs/framework.md)
- [Guía de laboratorios](docs/labs.md)
- [Checklist](CHECKLIST.md)
- [Historial](CHANGELOG.md)

Esta edición pública no contiene configuración de cuentas personales, credenciales, evidencias privadas ni proyectos de clientes. No se concede licencia abierta por defecto.
