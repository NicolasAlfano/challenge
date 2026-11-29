---
applyTo: "backend/**/*.py"
---
- Los puertos son Protocols en `domain/ports.py`. Los casos de uso van en `application/` y reciben puertos por constructor.
- `domain/` y `application/` nunca importan FastAPI, SQLAlchemy, httpx ni pydantic.
- Un endpoint nuevo requiere: schema en `api/v1/schemas.py`, ruta en `router.py`, test de integración y test unitario del servicio.
- Para tests unitarios usá fakes en memoria, nunca servicios externos.