# Docker Deployment Guide

Deploy Hierarchical Menu Tree API dengan Docker Compose.

## Prerequisites

- **Docker** 20.10 atau lebih tinggi
- **Docker Compose** v2 atau lebih tinggi

Cek versi yang terinstall:

```bash
docker --version
docker compose version
```

## Quick Start

### 1. Navigate ke Backend Directory

```bash
cd backend
```

### 2. Start Services

```bash
docker-compose up -d
```

Docker Compose akan:
- Build Go application image
- Start PostgreSQL container
- Start Backend container
- Create persistent volume untuk database

### 3. Verify Services

```bash
docker compose ps
```

Output:
```
NAME                STATUS          PORTS
menu-backend        Up              0.0.0.0:8080->8080/tcp
menu-postgres       Up (healthy)    0.0.0.0:5432->5432/tcp
```

### 4. Access Application

| Service | URL |
|---------|-----|
| API | http://localhost:8080 |
| Swagger UI | http://localhost:8080/swagger/index.html |
| PostgreSQL | localhost:5432 |

## Services Architecture

```
┌─────────────────────────────────────────────────────┐
│                 Docker Network                       │
│                  (menu-network)                      │
│                                                     │
│  ┌─────────────┐          ┌─────────────────────┐  │
│  │   Backend   │─────────▶│     PostgreSQL      │  │
│  │  (Go API)   │          │   (menu-db)         │  │
│  │   :8080     │          │     :5432           │  │
│  └─────────────┘          └─────────────────────┘  │
│                                                     │
└─────────────────────────────────────────────────────┘
```

### Backend Service

- **Image**: Built locally dari Dockerfile
- **Port**: 8080
- **Depends On**: PostgreSQL (wait for healthy)
- **Restart Policy**: unless-stopped

### PostgreSQL Service

- **Image**: postgres:16-alpine
- **Port**: 5432
- **Volume**: postgres_data (persistent)
- **Health Check**: pg_isready

## Environment Variables

### Backend Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `DB_HOST` | postgres | PostgreSQL container name |
| `DB_PORT` | 5432 | PostgreSQL port |
| `DB_USER` | postgres | Database user |
| `DB_PASSWORD` | secretpassword | Database password |
| `DB_NAME` | menu_db | Database name |

### PostgreSQL Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `POSTGRES_USER` | postgres | PostgreSQL admin user |
| `POSTGRES_PASSWORD` | secretpassword | PostgreSQL password |
| `POSTGRES_DB` | menu_db | Initial database |

## Common Commands

### Start Services

```bash
# Start di foreground (lihat logs)
docker-compose up

# Start di background
docker-compose up -d

# Start dengan rebuild
docker-compose up -d --build
```

### Stop Services

```bash
# Stop containers (keep volumes)
docker-compose down

# Stop containers + remove volumes (PERMANENT DELETE DATA)
docker-compose down -v

# Stop containers + remove images
docker-compose down --rmi local
```

### View Logs

```bash
# All services
docker-compose logs

# Specific service
docker-compose logs backend
docker-compose logs postgres

# Follow mode
docker-compose logs -f backend
```

### Rebuild

```bash
# Rebuild tanpa cache
docker-compose build --no-cache

# Rebuild dan up
docker-compose up -d --build
```

### Clean Slate (Full Reset)

```bash
# Stop + remove containers, volumes, networks
docker-compose down -v

# Remove images
docker-compose down --rmi local

# Remove everything including builds
docker-compose down -v --rmi local
```

### Check Status

```bash
# Container status
docker-compose ps

# Resource usage
docker stats

# Network info
docker network ls
```

### Access Database

```bash
# Connect dari host
psql -h localhost -U postgres -d menu_db

# Connect dari container
docker exec -it menu-postgres psql -U postgres -d menu_db
```

### Shell into Container

```bash
# Backend shell
docker exec -it menu-backend sh

# PostgreSQL shell
docker exec -it menu-postgres sh
```

## Troubleshooting

### Port Already in Use

**Error**: `Bind for port 8080 or 5432 failed: port already allocated`

**Solution**:

```bash
# Check what using the port
netstat -ano | findstr :8080
netstat -ano | findstr :5432

# Stop conflicting container
docker stop <container-name>

# Or use different port in docker-compose.yaml
```

### Database Connection Failed

**Error**: `Failed to connect database`

**Solution**:
1. Wait for PostgreSQL to be healthy:
   ```bash
   docker-compose ps
   ```
2. Check logs:
   ```bash
   docker-compose logs postgres
   ```
3. Ensure `DB_HOST=postgres` (container name)

### Container Won't Start

**Error**: `Container exited immediately`

**Solution**:
1. Check logs:
   ```bash
   docker-compose logs backend
   ```
2. Rebuild:
   ```bash
   docker-compose up -d --build
   ```
3. Check config.yaml exists in container:
   ```bash
   docker exec -it menu-backend ls -la
   ```

### Out of Disk Space

**Error**: `no space left on device`

**Solution**:
```bash
# Clean Docker resources
docker system prune -a

# Remove unused volumes
docker volume prune
```

### Permission Denied (Linux/Mac)

**Error**: `Permission denied` when creating files

**Solution**:
```bash
# Add current user to docker group
sudo usermod -aG docker $USER

# Or run with sudo (not recommended)
sudo docker-compose up
```

## Data Persistence

Database data tersimpan di Docker volume `backend_postgres_data`.

```bash
# List volumes
docker volume ls

# Inspect volume
docker volume inspect backend_postgres_data
```

**Warning**: `docker-compose down -v` akan menghapus semua data database.

## Production Considerations

Untuk deployment production, pertimbangkan:

### Security

- [ ] Ganti default password
- [ ] Gunakan environment variables untuk secrets
- [ ] Aktifkan SSL/TLS untuk database connection
- [ ] Batasi container privileges

### Performance

- [ ] Set resource limits (CPU, Memory)
- [ ] Gunakan production-grade database
- [ ] Configure connection pooling
- [ ] Enable query logging untuk debugging

### Reliability

- [ ] Setup health checks tambahan
- [ ] Configure logging aggregation
- [ ] Setup monitoring dan alerting
- [ ] Backup strategy untuk database

### Example: Production docker-compose.override.yml

```yaml
services:
  backend:
    environment:
      - DB_SSLMODE=require
    deploy:
      resources:
        limits:
          cpus: '0.5'
          memory: 512M
        reservations:
          cpus: '0.25'
          memory: 256M

  postgres:
    environment:
      - POSTGRES_MAX_CONNECTIONS=100
      - POSTGRES_SHARED_BUFFERS=256MB
    deploy:
      resources:
        limits:
          cpus: '1.0'
          memory: 1G
```

## See Also

- [Backend README](README.md) - Local development guide
- [Swagger Documentation](http://localhost:8080/swagger/index.html) - API documentation

## License

MIT
