# Gestión de Estudiantes

Aplicación React que administra estudiantes mediante una API REST en Spring Boot con PostgreSQL.

## Requisitos

- Java 21
- Node.js 20 o superior
- PostgreSQL 15 o superior

## Instalación

1. Crear la base de datos:

```sql
CREATE DATABASE gestion_estudiantes;
```

2. Iniciar la API (puerto 8080):

```bash
cd backend
DB_PASSWORD=su_clave ./mvnw spring-boot:run
```

3. Iniciar el frontend (puerto 5173):

```bash
cd frontend
npm install
npm run dev
```

Abrir http://localhost:5173

## Variables de entorno

| Variable | Valor por defecto |
|---|---|
| DB_HOST | localhost |
| DB_PORT | 5432 |
| DB_NAME | gestion_estudiantes |
| DB_USER | postgres |
| DB_PASSWORD | postgres |
| CORS_ORIGINS | http://localhost:5173 |
| SEED_DATA | true |
| VITE_API_URL | http://localhost:8080/api |

## API

| Método | Ruta | Respuesta |
|---|---|---|
| GET | /api/estudiantes?nombre= | 200 |
| GET | /api/estudiantes/{id} | 200 · 404 |
| POST | /api/estudiantes | 201 · 400 · 409 |
| PUT | /api/estudiantes/{id} | 200 · 400 · 404 · 409 |
| DELETE | /api/estudiantes/{id} | 204 · 404 |

## Pruebas

```bash
cd backend && ./mvnw test
cd frontend && npm run lint
```
