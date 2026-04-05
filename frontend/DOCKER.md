# Docker Deployment Guide - Frontend

Deploy Hierarchical Menu Tree Frontend dengan Docker.

## Prerequisites

- **Docker** 20.10 atau lebih tinggi
- **Docker Compose** v2 atau lebih tinggi

Cek versi yang terinstall:

```bash
docker --version
docker compose version
```

## Quick Start

### 1. Navigate ke Frontend Directory

```bash
cd frontend
```

### 2. Build dan Run Container

```bash
docker build -t menu-frontend .
docker run -p 3000:3000 menu-frontend
```

Atau dengan Docker Compose:

```bash
docker compose up -d --build
```

### 3. Access Application

Buka browser: **http://localhost:3000**

## Docker Compose

Jika menggunakan Docker Compose untuk orchestrate frontend saja:

```yaml
# docker-compose.yaml
services:
  frontend:
    build: .
    container_name: menu-frontend
    ports:
      - "3000:3000"
    environment:
      - NEXT_PUBLIC_API_URL=http://localhost:8080/api
    restart: unless-stopped
```

Run:

```bash
docker compose up -d
```

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `NEXT_PUBLIC_API_URL` | http://localhost:8080/api | Backend API URL |
| `NODE_ENV` | production | Node environment |

## Common Commands

### Build Image

```bash
# Build tanpa cache
docker build --no-cache -t menu-frontend .

# Build dengan tag
docker build -t menu-frontend:latest .
```

### Run Container

```bash
# Run di foreground (lihat logs)
docker run -p 3000:3000 menu-frontend

# Run di background
docker run -d -p 3000:3000 --name menu-frontend menu-frontend
```

### Stop and Remove

```bash
# Stop container
docker stop menu-frontend

# Remove container
docker rm menu-frontend

# Stop dan remove
docker compose down
```

### View Logs

```bash
# Semua logs
docker logs menu-frontend

# Follow mode
docker logs -f menu-frontend

# Docker Compose logs
docker compose logs -f
```

### Shell into Container

```bash
docker exec -it menu-frontend sh
```

### Clean Build

```bash
# Remove image
docker rmi menu-frontend

# Full clean (remove containers, images, volumes)
docker system prune -a
```

## Services Architecture

```
┌─────────────────────────────────────────────────────┐
│                  Host Machine                         │
│                                                      │
│   ┌──────────────┐         ┌──────────────────┐    │
│   │   Browser    │────────▶│  Frontend        │    │
│   │              │         │  (Container)     │    │
│   └──────────────┘         │  localhost:3000   │    │
│                            └────────┬─────────┘    │
│                                     │              │
│                                     │ HTTP         │
│                                     ▼              │
│                            ┌──────────────────┐    │
│                            │  Backend API     │    │
│                            │  localhost:8080  │    │
│                            └────────┬─────────┘    │
│                                     │              │
│                                     │              │
│                                     ▼              │
│                            ┌──────────────────┐    │
│                            │  PostgreSQL      │    │
│                            │  localhost:5432  │    │
│                            └──────────────────┘    │
└─────────────────────────────────────────────────────┘
```

## Connecting to Backend

### Local Backend

Pastikan backend running di `http://localhost:8080`.

### Docker Backend

Jika backend juga pakai Docker, pastikan containers berada di network yang sama:

```bash
# Create network
docker network create menu-network

# Run backend dengan network
docker run -d --network menu-network --name menu-backend menu-backend

# Run frontend dengan network
docker run -d --network menu-network -p 3000:3000 menu-frontend
```

Atau dengan docker-compose:

```yaml
version: "3.9"

services:
  frontend:
    build: .
    ports:
      - "3000:3000"
    networks:
      - menu-network

networks:
  menu-network:
    driver: bridge
```

## Troubleshooting

### Port Already in Use

**Error**: `Bind for port 3000 failed: port already allocated`

**Solution**:
```bash
# Check what using port 3000
netstat -ano | findstr :3000

# Stop conflicting container
docker stop menu-frontend

# Or use different port
docker run -p 3001:3000 menu-frontend
```

### API Connection Failed

**Error**: `Network Error` atau CORS errors

**Solution**:
1. Pastikan backend running
2. Cek backend CORS configuration
3. Update `NEXT_PUBLIC_API_URL` environment variable

```bash
docker run -p 3000:3000 \
  -e NEXT_PUBLIC_API_URL=http://localhost:8080/api \
  menu-frontend
```

### Container Won't Start

**Error**: Container exited immediately

**Solution**:
```bash
# Check logs
docker logs menu-frontend

# Rebuild
docker build --no-cache -t menu-frontend .
docker run -p 3000:3000 menu-frontend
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

## Production Considerations

Untuk deployment production, pertimbangkan:

### Security

- [ ] Ganti default API URL untuk production
- [ ] Gunakan HTTPS
- [ ] Batasi container privileges

### Performance

- [ ] Set resource limits (CPU, Memory)
- [ ] Enable caching headers
- [ ] Configure CDN untuk static assets

### Reliability

- [ ] Setup health checks
- [ ] Configure logging
- [ ] Setup monitoring

### Example: Production docker-compose.override.yml

```yaml
services:
  frontend:
    environment:
      - NODE_ENV=production
    deploy:
      resources:
        limits:
          cpus: '0.5'
          memory: 512M
```

## See Also

- [Frontend README](README.md) - Local development guide
- [Backend README](../backend/README.md) - Backend documentation
- [Backend DOCKER.md](../backend/DOCKER.md) - Backend Docker deployment

## License

MIT
