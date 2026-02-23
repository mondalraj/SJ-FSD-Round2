# Authentication API

## Overview
REST API with JWT-based user authentication and protected routes.

## Prerequisites
- Bun (or Node.js 18+)
- Docker (for PostgreSQL)

## Quick Start
```bash
cp .env.example .env
docker-compose up -d
bun install
bun run start:dev
```

> **Note:** PostgreSQL must be running before starting the app. Run `docker-compose up -d` to start it.

## Verify Your Fix
```bash
bun test
```

## Stack
- NestJS
- PostgreSQL
- JWT
- Drizzle ORM
