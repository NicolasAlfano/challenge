---
description: Agrega un endpoint siguiendo la arquitectura hexagonal del proyecto
---
Quiero agregar un endpoint nuevo. Antes de escribir código:
1. Leé `domain/ports.py`, `application/` y `api/v1/router.py`.
2. Explicame en pocas líneas qué puerto, caso de uso y schema hacen falta.
3. Esperá mi confirmación.
Después implementalo capa por capa, con tests unitarios y de integración, y corré ruff y pytest.