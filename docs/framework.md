# Marco de seguridad y gobernanza de agentes

## Principios
Zero Trust: verificar contexto y permisos de cada acción. Least Privilege: limitar recurso, acción, ámbito y tiempo. Privacy by Design: minimizar y separar datos. Defense in Depth: controles independientes en aplicación, herramienta, almacenamiento y supervisión. HITL: aprobación explícita cuando el riesgo o efecto lo requiera.

## Nueve competencias
1. Identidad y autorización.
2. Permisos mínimos y aislamiento.
3. Consentimiento y aprobación humana.
4. Inyección de prompts y contenido no confiable.
5. Gobernanza y clasificación de datos.
6. Seguridad de integraciones y dependencias.
7. Auditoría y trazabilidad.
8. Gestión de incidentes y recuperación.
9. Evaluación continua y control de cambios.

## Clasificación orientativa
L0 público; L1 interno; L2 confidencial; L3 información personal/sensible; L4 secretos/credenciales, acceso estrictamente restringido. Adaptar a la política de cada organización. No copiar datos sensibles a entornos de prueba.

## Security Gate propuesto
| Control | Evidencia requerida |
|---|---|
| Identidad | Identidad de usuario/agente y sesión comprobada |
| Permiso mínimo | Inventario de ámbitos y recursos |
| Aislamiento | Datos sintéticos y entorno de pruebas |
| HITL | Aprobaciones de acciones con efectos |
| Entrada no confiable | Pruebas negativas de prompt injection |
| Datos | Clasificación, minimización y retención |
| Integraciones | Dependencias verificadas, versiones y permisos |
| Auditoría | Registro suficiente sin secretos |
| Incidentes | Procedimiento de detención, revocación y recuperación |

Cualquier control crítico sin evidencia o con fallo no mitigado implica No-Go. Un control local aprobado no prueba que el servicio externo aplique el mismo permiso.
