## kp-ms-crm

NestJS service with DDD-style layers for CRM (Customer Relationship Management). Uses PostgreSQL.

### Prerequisites

- Node.js 18+
- PostgreSQL
- npm or yarn

### Installation

```bash
npm install
```

### Environment Configuration

The application supports multiple environments using `.env` files:

- `.env.development` - Development environment
- `.env.production` - Production environment
- `.env` - Fallback (optional)

Copy the example file and configure your environment:

```bash
cp env.example .env.development
cp env.example .env.production
```

Edit the files with your specific configuration values.

### Run

#### Development Mode

```bash
npm run dev
```

This will:
- Load variables from `.env.development`
- Start the application in watch mode (auto-reload on changes)
- Run on `http://localhost:3000`

#### Production Mode

```bash
npm run prod
```

This will:
- Load variables from `.env.production`
- Start the application in production mode
- Run on the port specified in your `.env.production` file

#### Other Commands

```bash
npm run start:dev  # Alias for npm run dev
npm start          # Production mode (same as npm run prod)
npm run build      # Build the application
```

App runs on `http://localhost:3000` by default (configurable via `APP_INTERNAL_PORT` in `.env` files).

### Database Management

#### Recreating Tables After Schema Changes

If you've changed table names or schema structure, you need to recreate the tables. TypeORM with `synchronize: true` will create new tables but won't automatically drop old ones.

**Option 1: Using the reset script (Recommended)**

```bash
npm run db:reset
```

This script will:
- Drop all old tables (without 't' prefix)
- Allow TypeORM to recreate them with the new names on next application start

**Option 2: Using TypeScript script**

```bash
npm run db:recreate
```

This script will:
- Drop all existing tables
- Immediately recreate them with the new schema

**Option 3: Manual SQL**

Execute the SQL script directly:

```bash
psql -h localhost -U kp_crm_user -d kp_crm_db -f scripts/drop-old-tables.sql
```

Then restart the application to let TypeORM create the new tables.

**Note:** Make sure to backup your data before running these scripts in production!

### Docker

#### Build Docker Image

Build the Docker image from the project root:

```bash
docker build -f docker/Dockerfile -t kp-ms-crm:latest .
```

Or with a specific tag:

```bash
docker build -f docker/Dockerfile -t kp-ms-crm:1.0.0 .
```

For a specific platform (e.g., linux/amd64):

```bash
docker build --platform linux/amd64 -f docker/Dockerfile -t kp-ms-crm:latest .
```

#### Run Docker Container

Run the container with environment variables:

```bash
docker run -d \
  --name kp-ms-crm-container \
  --env-file .env.production \
  -p 3000:3000 \
  kp-ms-crm:latest
```

Or with inline environment variables:

```bash
docker run -d \
  --name kp-ms-crm-container \
  -e DB_HOST=postgres \
  -e DB_PORT=5432 \
  -e DB_USERNAME=kp_crm_user \
  -e DB_PASSWORD=your-password \
  -e DB_NAME=kp_crm_db \
  -e APP_INTERNAL_PORT=3000 \
  -p 3000:3000 \
  kp-ms-crm:latest
```

#### Docker Compose

Use Docker Compose to run the full stack (application + PostgreSQL + Redis + Nginx):

```bash
# From project root
docker-compose -f docker/docker-compose.yml up -d
```

View logs:

```bash
docker-compose -f docker/docker-compose.yml logs -f
```

Stop services:

```bash
docker-compose -f docker/docker-compose.yml down
```

For more detailed Docker deployment instructions, see the `docker/docker-build-guide.md` file.

### REST Endpoints

- `GET/POST/PATCH/DELETE /persons`
- `GET/POST/PATCH/DELETE /communication-channels`
- `GET/POST/PATCH/DELETE /identifications`
- `GET/POST/PATCH/DELETE /person-digital-contents`
- `GET/POST/PATCH/DELETE /contacts`
- `GET/POST/PATCH/DELETE /work-experiences`
- `GET/POST/PATCH/DELETE /economic-activities`
- `GET/POST/PATCH/DELETE /payment-methods`
- `GET/POST/PATCH/DELETE /organizations`
- `GET/POST/PATCH/DELETE /product-services`
- `GET/POST/PATCH/DELETE /organization-product-services`
- `GET/POST/PATCH/DELETE /product-service-specialities`
- `GET/POST/PATCH/DELETE /members`
- `GET/POST/PATCH/DELETE /schedule`
- `GET/POST/PATCH/DELETE /economic-activity-products`

### Filter by personId

Endpoints that support filtering by `personId` query parameter:
- `GET /communication-channels?personId=1`
- `GET /identifications?personId=1`
- `GET /person-digital-contents?personId=1`
- `GET /contacts?personId=1`
- `GET /work-experiences?personId=1`
- `GET /economic-activities?personId=1`
- `GET /payment-methods?personId=1`
- `GET /organizations?personId=1`
- `GET /product-services?personId=1`
- `GET /members?personId=1`

### Filter by economicActivityId

Endpoints that support filtering by `economicActivityId` query parameter:
- `GET /economic-activity-products?economicActivityId=1`

### Organization Hierarchy

Endpoints for organization hierarchical relationships:
- `GET /organizations/:id/children` - List direct children organizations of an organization

Audit fields available in all entities: `created_by`, `created_at`, `updated_by`, `updated_at`, `deleted_by`, `deleted_at`.






