# Guía para Generar Imagen Docker - kp-ms-crm

Esta guía explica cómo crear y ejecutar una imagen Docker del microservicio kp-ms-crm en formato Linux.

## Prerrequisitos

- Docker instalado en tu sistema
- Acceso al código fuente del proyecto
- Variables de entorno configuradas

## Archivos Creados

### 1. Dockerfile
Archivo de configuración para construir la imagen Docker con:
- Imagen base: Node.js 18 Alpine Linux
- Build multi-etapa para optimizar tamaño
- Usuario no-root para seguridad
- Puerto 3000 expuesto

### 2. .dockerignore
Excluye archivos innecesarios del contexto de build para reducir el tamaño de la imagen.

## Pasos para Generar la Imagen

### 1. Preparar el Entorno

Asegúrate de estar en el directorio raíz del proyecto:
```bash
cd /Users/admin/DevelopmentRCM/KPLIAN/BACKEND/kp-ms-crm
```

### 2. Crear Archivo de Variables de Entorno

Crea un archivo `.env` con las variables necesarias:
```bash
cp .env.example .env
```

Edita `.env` con tus valores reales:
```env
# Database Configuration
DB_HOST=tu-host-postgres
DB_PORT=5432
DB_USERNAME=tu-usuario
DB_PASSWORD=tu-password
DB_NAME=tu-base-datos

# Server Configuration
APP_INTERNAL_PORT=3000
API_PREFIX=api

# CORS Configuration
ALLOWED_ORIGINS=http://localhost:3003
```

### 3. Construir la Imagen Docker

```bash
# Construir la imagen con tag
docker build -t kp-ms-crm:latest .

# O con tag específico de versión
docker build -t kp-ms-crm:1.0.0 .

# Para arquitectura específica (opcional)
docker build --platform linux/amd64 -t kp-ms-crm:latest .
```

### 4. Verificar la Imagen Creada

```bash
# Listar imágenes Docker
docker images | grep kp-ms-crm

# Inspeccionar la imagen
docker inspect kp-ms-crm:latest
```

## Ejecutar el Contenedor

### 1. Ejecutar con Variables de Entorno desde Archivo

```bash
docker run -d \
  --name kp-ms-crm-container \
  --env-file .env \
  -p 3000:3000 \
  kp-ms-crm:latest
```

### 2. Ejecutar con Variables de Entorno Inline

```bash
docker run -d \
  --name kp-ms-crm-container \
  -e DB_HOST=tu-host-postgres \
  -e DB_PORT=5432 \
  -e DB_USERNAME=tu-usuario \
  -e DB_PASSWORD=tu-password \
  -e DB_NAME=tu-base-datos \
  -e APP_INTERNAL_PORT=3000 \
  -e API_PREFIX=api \
  -p 3000:3000 \
  kp-ms-crm:latest
```

### 3. Ejecutar en Modo Interactivo (para debugging)

```bash
docker run -it \
  --env-file .env \
  -p 3000:3000 \
  kp-ms-crm:latest
```

## Comandos Útiles

### Gestión del Contenedor

```bash
# Ver contenedores en ejecución
docker ps

# Ver logs del contenedor
docker logs kp-ms-crm-container

# Seguir logs en tiempo real
docker logs -f kp-ms-crm-container

# Detener el contenedor
docker stop kp-ms-crm-container

# Reiniciar el contenedor
docker restart kp-ms-crm-container

# Eliminar el contenedor
docker rm kp-ms-crm-container
```

### Acceso al Contenedor

```bash
# Ejecutar bash dentro del contenedor
docker exec -it kp-ms-crm-container sh

# Ejecutar comando específico
docker exec kp-ms-crm-container npm --version
```

## Docker Compose (Opcional)

Crear `docker-compose.yml` para facilitar el despliegue:

```yaml
version: '3.8'

services:
  kp-ms-crm:
    build: .
    container_name: kp-ms-crm-container
    ports:
      - "3000:3000"
    env_file:
      - .env
    restart: unless-stopped
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:3000/api"]
      interval: 30s
      timeout: 10s
      retries: 3
```

Ejecutar con Docker Compose:
```bash
# Construir y ejecutar
docker-compose up -d

# Ver logs
docker-compose logs -f

# Detener
docker-compose down
```

## Publicar la Imagen

### 1. Etiquetar para Registry

```bash
# Para Docker Hub
docker tag kp-ms-crm:latest tu-usuario/kp-ms-crm:latest

# Para registry privado
docker tag kp-ms-crm:latest registry.tu-empresa.com/kp-ms-crm:latest
```

### 2. Subir al Registry

```bash
# Login al registry
docker login

# Push de la imagen
docker push tu-usuario/kp-ms-crm:latest
```

## Verificación de la Aplicación

Una vez que el contenedor esté ejecutándose:

```bash
# Verificar que la aplicación responde
curl http://localhost:3000/api

# Verificar endpoints específicos
curl http://localhost:3000/api/persons
```

## Troubleshooting

### Problemas Comunes

1. **Error de conexión a base de datos**:
   - Verificar variables de entorno
   - Asegurar que la base de datos sea accesible desde el contenedor

2. **Puerto ya en uso**:
   ```bash
   # Usar puerto diferente
   docker run -p 3001:3000 kp-ms-crm:latest
   ```

3. **Imagen muy grande**:
   - El Dockerfile usa multi-stage build para optimizar
   - Verificar que .dockerignore excluya archivos innecesarios

4. **Permisos**:
   - El contenedor usa usuario no-root por seguridad
   - Si hay problemas de permisos, verificar ownership de archivos

### Logs de Debug

```bash
# Ver logs detallados del build
docker build --no-cache -t kp-ms-crm:latest .

# Ejecutar con logs de debug
docker run --env-file .env -e DEBUG=* kp-ms-crm:latest
```

## Optimizaciones de Producción

1. **Multi-stage build**: Ya implementado para reducir tamaño
2. **Usuario no-root**: Implementado para seguridad
3. **Health checks**: Agregar en docker-compose.yml
4. **Resource limits**: Configurar en producción

```bash
# Ejecutar con límites de recursos
docker run -d \
  --memory="512m" \
  --cpus="0.5" \
  --env-file .env \
  -p 3000:3000 \
  kp-ms-crm:latest
```

