

# Challenge API

![CI](https://github.com/NicolasAlfano/challenge/actions/workflows/ci.yml/badge.svg)

API de consulta de cotizaciones con FastAPI, PostgreSQL y un frontend en React.

[![Coverage Status](https://coveralls.io/repos/github/NicolasAlfano/challenge/badge.svg?branch=main)](https://coveralls.io/github/NicolasAlfano/challenge?branch=main)



# Challenge API

![CI](https://github.com/NicolasAlfano/challenge/actions/workflows/ci.yml/badge.svg)
[![Coverage Status](https://coveralls.io/repos/github/NicolasAlfano/challenge/badge.svg?branch=main)](https://coveralls.io/github/NicolasAlfano/challenge?branch=main)

API REST para consultar cotizaciones de monedas y guardar el historial de consultas.
Backend en FastAPI con arquitectura hexagonal, PostgreSQL y un frontend mínimo en React.

- **API en vivo:** https://challenge-api-8o1p.onrender.com/docs
- **Frontend:** https://challenge-web-7gzb.onrender.com

> El plan gratuito de Render apaga el servicio tras 15 minutos sin tráfico: el primer
> request puede tardar cerca de un minuto. La base gratuita expira a los 30 días.

## Stack

Python 3.12 · FastAPI · SQLAlchemy 2 · Alembic · PostgreSQL 16 · React + TypeScript (Vite) ·
Docker Compose · GitHub Actions · Coveralls · Render

## Cómo correrlo

Requisitos: Docker Desktop.

```bash
cp .env.example .env
# Editá .env y poné valores propios. Podés generar uno con: openssl rand -hex 24
docker compose up -d --build
```

- API: http://127.0.0.1:8000 (Swagger en `/docs`)
- Todos los endpoints bajo `/api/v1`, salvo `/health`, requieren el header `X-API-Key`
  con el valor de `APP_API_KEY`.

Tests (se ejecutan en un contenedor aislado):

```bash
docker compose run --rm test
```

Frontend, en otra terminal:

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

## API

| Método | Ruta | Auth | Descripción |
|---|---|---|---|
| GET | `/api/v1/health` | No | Estado del servicio |
| GET | `/api/v1/rates?base=USD&target=ARS` | `X-API-Key` | Cotización entre dos monedas; guarda la consulta |
| GET | `/api/v1/history` | `X-API-Key` | Consultas realizadas, de la más reciente a la más antigua |

Hay una colección de Postman en [`postman/`](postman/) y un Swagger interactivo en `/docs`.

## Arquitectura

Arquitectura hexagonal (puertos y adaptadores), siguiendo las ideas de
[Explicit Architecture](https://herbertograca.com/2017/11/16/explicit-architecture-01-ddd-hexagonal-onion-clean-cqrs-how-i-put-it-all-together/).
Las dependencias apuntan siempre hacia el centro.

```mermaid
flowchart LR
    C[Cliente HTTP] --> A[api/v1<br/>controllers]
    A --> S[application<br/>RateService]
    S --> P{{domain<br/>puertos}}
    D[infrastructure/db<br/>repositorio SQLAlchemy] -. implementa .-> P
    K[infrastructure/clients<br/>proveedor de cotizaciones] -. implementa .-> P
```

| Capa | Carpeta | Responsabilidad |
|---|---|---|
| Controller | `app/api/v1` | Traduce HTTP a llamadas al caso de uso; auth y validación |
| Service | `app/application` | Orquesta el caso de uso |
| Dominio | `app/domain` | Modelos, excepciones y puertos (interfaces) |
| Repository | `app/infrastructure/db` | Persistencia detrás de un puerto |
| Client | `app/infrastructure/clients` | Acceso a proveedores externos detrás de un puerto |

## Decisiones clave

- **Puertos y adaptadores:** el dominio y la aplicación no importan frameworks. Pasar de
  un repositorio en memoria a PostgreSQL no tocó la lógica de negocio.
- **Inyección de dependencias** por constructor; los adaptadores se enchufan en
  `api/v1/dependencies.py`.
- **Configuración por variables de entorno** (`pydantic-settings`). Sin valores por
  defecto para secretos: si falta la API key, la app no arranca.
- **Versionado de API** con prefijo `/api/v1`.
- **Seguridad:** API key por header, comparada en tiempo constante; puertos de Docker
  publicados solo en `127.0.0.1`; contenedor sin privilegios de administrador.
- **Migraciones con Alembic**, aplicadas al arrancar. El CI verifica que modelos y
  migraciones estén sincronizados.
- **Estrategia de tests:** unit (una capa aislada, con dobles de prueba) e integration
  (caja negra por HTTP). Cada test arma su propio estado y ninguno depende de servicios
  externos. Cobertura medida con Coveralls.
- **CI:** GitHub Actions corre migraciones y tests contra un PostgreSQL real, además de
  lint y build del frontend y build de las imágenes Docker.
- **Infraestructura como código:** `docker-compose.yml` para local y `render.yaml` para
  el deploy.

## Limitaciones conocidas

- El proveedor de cotizaciones es un adaptador estático con valores de ejemplo. Gracias
  al puerto `RateProvider`, reemplazarlo por uno real (o agregar varios con el patrón
  Strategy) no modifica el dominio ni el servicio.
- El frontend es mínimo: solo verifica la conexión con el backend.
- Los tests con repositorio SQLAlchemy usan SQLite; el CI además aplica las migraciones
  sobre PostgreSQL real.