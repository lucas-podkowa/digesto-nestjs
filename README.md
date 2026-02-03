# Digesto Institucional API

API REST desarrollada con NestJS para la gestión de documentos institucionales y convenios empresariales.

## 📋 Descripción

Sistema de gestión documental que permite administrar:
- **Documentos**: Gestión de documentos institucionales con tipos, archivos y metadatos
- **Convenios**: Administración de convenios empresariales
- **Empresas**: Catálogo de empresas asociadas
- **Tipos**: Clasificación de documentos y convenios

## 🛠️ Tecnologías

- **NestJS** v11 - Framework backend
- **Prisma** v7 - ORM para PostgreSQL
- **PostgreSQL** 15 - Base de datos
- **Docker** - Contenedorización
- **Swagger** - Documentación de API
- **TypeScript** - Lenguaje de programación

## 🚀 Inicio Rápido

### Prerrequisitos

- Node.js 18+ 
- pnpm (recomendado) o npm
- Docker y Docker Compose

### Instalación

1. **Clonar el repositorio e instalar dependencias**
```bash
pnpm install
```

2. **Configurar variables de entorno**
```bash
# Copiar el archivo de ejemplo
cp .env.example .env

# Editar .env si es necesario (la configuración por defecto funciona)
```

3. **Iniciar la base de datos con Docker**
```bash
pnpm run docker:up
```

4. **Generar el cliente de Prisma**
```bash
pnpm run prisma:generate
```

5. **Ejecutar migraciones (crear las tablas)**
```bash
pnpm run prisma:migrate
```

6. **Iniciar la aplicación en modo desarrollo**
```bash
pnpm run start:dev
```

La API estará disponible en: `http://localhost:3000`

La documentación Swagger estará en: `http://localhost:3000/api`

## 📦 Scripts Disponibles

### Aplicación
- `pnpm run start` - Iniciar en modo producción
- `pnpm run start:dev` - Iniciar en modo desarrollo (watch mode)
- `pnpm run start:debug` - Iniciar en modo debug
- `pnpm run build` - Compilar la aplicación

### Base de Datos (Prisma)
- `pnpm run prisma:generate` - Generar cliente de Prisma
- `pnpm run prisma:migrate` - Crear y aplicar migraciones
- `pnpm run prisma:push` - Sincronizar schema sin crear migración
- `pnpm run prisma:studio` - Abrir Prisma Studio (UI visual)

### Docker
- `pnpm run docker:up` - Iniciar contenedores en segundo plano
- `pnpm run docker:down` - Detener y eliminar contenedores

### Testing
- `pnpm run test` - Ejecutar tests unitarios
- `pnpm run test:watch` - Tests en modo watch
- `pnpm run test:cov` - Tests con cobertura
- `pnpm run test:e2e` - Tests end-to-end

### Calidad de Código
- `pnpm run lint` - Ejecutar ESLint
- `pnpm run format` - Formatear código con Prettier

## 🗄️ Base de Datos

### Conexión

La aplicación se conecta a PostgreSQL usando la siguiente configuración (definida en `.env`):

```
DATABASE_URL="postgresql://admin:admin@localhost:5499/digesto?schema=public"
```

### Gestión con Prisma Studio

Para visualizar y editar datos de forma visual:

```bash
pnpm run prisma:studio
```

Esto abrirá una interfaz web en `http://localhost:5555`

### Migraciones

Para crear una nueva migración después de modificar `schema.prisma`:

```bash
pnpm run prisma:migrate
```

## 🐳 Docker

El proyecto incluye un `docker-compose.yml` que configura:

- **PostgreSQL 15**: Base de datos principal
  - Puerto: 5499 (host) → 5432 (contenedor)
  - Usuario: admin
  - Contraseña: admin
  - Base de datos: digesto

### Comandos útiles de Docker

```bash
# Ver logs de la base de datos
docker-compose logs -f postgres

# Acceder al contenedor de PostgreSQL
docker exec -it myapp-postgres psql -U admin -d digesto

# Reiniciar la base de datos
docker-compose restart postgres

# Eliminar volúmenes (⚠️ BORRA TODOS LOS DATOS)
docker-compose down -v
```

## 📚 Documentación API

La documentación interactiva de la API está disponible en:

**Swagger UI**: `http://localhost:3000/api`

Incluye todos los endpoints con:
- Descripción de parámetros
- Ejemplos de request/response
- Posibilidad de probar directamente desde el navegador

## 🏗️ Estructura del Proyecto

```
my-nest-app/
├── prisma/
│   └── schema.prisma          # Schema de base de datos
├── src/
│   ├── common/                # Utilidades compartidas
│   ├── convenios/             # Módulo de convenios
│   ├── documentos/            # Módulo de documentos
│   ├── empresas/              # Módulo de empresas
│   ├── prisma/                # Módulo de Prisma
│   ├── tipos-convenios/       # Módulo de tipos de convenios
│   ├── tipos-documentos/      # Módulo de tipos de documentos
│   ├── app.module.ts          # Módulo principal
│   └── main.ts                # Punto de entrada
├── test/                      # Tests e2e
├── docker-compose.yml         # Configuración de Docker
├── .env                       # Variables de entorno
└── package.json               # Dependencias y scripts
```

## 🔧 Solución de Problemas

### La base de datos no se conecta

1. Verificar que Docker esté corriendo:
```bash
docker ps
```

2. Verificar que el contenedor de PostgreSQL esté activo:
```bash
docker-compose ps
```

3. Revisar logs del contenedor:
```bash
docker-compose logs postgres
```

### Error al generar el cliente de Prisma

```bash
# Limpiar y regenerar
rm -rf node_modules/.prisma
pnpm run prisma:generate
```

### Puerto 5499 ya en uso

Cambiar el puerto en `docker-compose.yml` y actualizar `DATABASE_URL` en `.env`

## 📝 Licencia

UNLICENSED - Proyecto privado

## 👥 Autor

[Tu nombre o equipo]
