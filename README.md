# TaskFlow API

API RESTful para gestión de tareas desarrollada con Express y TypeScript, conectada a una base de datos PostgreSQL.

## Características implementadas

- **Servidor Express** con TypeScript
- **Middleware globales**: CORS, JSON parsing, URL-encoded
- **Conexión a PostgreSQL** con pool de conexiones
- **Endpoint de health check** que verifica estado del servidor y base de datos
- **Manejo de errores** centralizado
- **Hot-reload** en desarrollo con ts-node-dev
- **Variables de entorno** con dotenv

## Tecnologías

- **Runtime**: Node.js
- **Framework**: Express 5
- **Language**: TypeScript 6
- **Database**: PostgreSQL (pg)
- **Dev Tools**: ts-node-dev, @types/*

## Estructura del proyecto

```
taskflow-api/
├── src/
│   ├── config/
│   │   └── database.ts      # Pool de conexiones PostgreSQL
│   ├── routes/
│   │   └── health.ts        # Endpoint de verificación de salud
│   └── index.ts             # Entry point de la aplicación
├── dist/                    # Compiled JavaScript
├── .env.example             # Plantilla de variables de entorno
├── .gitignore
├── AGENTS.md
├── package.json
└── tsconfig.json
```

## Instalación

```bash
# Clonar el repositorio
git clone <url-del-repositorio>

# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env
# Editar .env con tus credenciales de PostgreSQL
```

## Variables de entorno

| Variable | Descripción | Ejemplo |
|----------|-------------|---------|
| `PORT` | Puerto del servidor | `3000` |
| `DATABASE_URL` | URL de conexión a PostgreSQL | `postgresql://user:pass@localhost:5432/db` |
| `NODE_ENV` | Entorno de ejecución | `development` |

## Comandos disponibles

```bash
# Desarrollo con hot-reload
npm run dev

# Compilar TypeScript
npm run build

# Ejecutar en producción
npm start
```

## Endpoints

### GET `/`
Respuesta informativa de la API.

```json
{
  "message": "🚀 TaskFlow API — Clase 1",
  "version": "1.0.0",
  "docs": "/api/health"
}
```

### GET `/api/health`
Verifica el estado del servidor y la conexión a la base de datos.

**Respuesta exitosa (200):**
```json
{
  "status": "ok",
  "message": "TaskFlow API funcionando correctamente",
  "database": {
    "status": "connected",
    "timestamp": "2026-06-24T..."
  },
  "environment": "development"
}
```

**Error de conexión (500):**
```json
{
  "status": "error",
  "message": "Error de conexión a la base de datos",
  "database": {
    "status": "disconnected"
  }
}
```

## Configuración de TypeScript

- **Target**: ES2020
- **Module**: CommonJS
- **Strict mode**: Habilitado
- **Output**: `./dist`
- **Root**: `./src`

## License

ISC
