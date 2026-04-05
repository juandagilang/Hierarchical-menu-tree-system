# Backend - Hierarchical Menu Tree API

REST API untuk mengelola struktur menu hierarkis menggunakan Go dan Gin Framework.

## Prerequisites

- **Go** 1.25 atau lebih tinggi
- **PostgreSQL** 16 atau lebih tinggi
- **Git** untuk clone repository

## Setup Local Development

### 1. Clone dan Install Dependencies

```bash
# Clone repository (jika belum)
git clone <repository-url>
cd Hierarchical menu tree system/backend

# Install Go dependencies
go mod download
```

### 2. Database Setup

Pastikan PostgreSQL sudah terinstall dan running.

```bash
# Login ke PostgreSQL
psql -U postgres

# Buat database baru
CREATE DATABASE menu_db;

# Keluar dari psql
\q
```

Atau dengan command line:

```bash
# Create database
createdb -U postgres menu_db

# Atau jika menggunakan Docker
docker run -d --name menu-postgres \
  -e POSTGRES_DB=menu_db \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=secretpassword \
  -p 5432:5432 \
  postgres:16-alpine
```

### 3. Configuration

Edit file `config.yaml` di root folder backend:

```yaml
DB_HOST: localhost
DB_PORT: "5432"
DB_USER: postgres
DB_PASSWORD: your_password_here
DB_NAME: menu_db
```

Atau gunakan environment variables:

```bash
export DB_HOST=localhost
export DB_PORT=5432
export DB_USER=postgres
export DB_PASSWORD=your_password_here
export DB_NAME=menu_db
```

### 4. Run Server

```bash
# Run dengan default config path (.)
go run ./cmd/server/main.go

# Run dengan custom config path
go run ./cmd/server/main.go /path/to/config
```

Server akan running di `http://localhost:8080`

## API Documentation

### Swagger UI

Dokumentasi interaktif tersedia di Swagger UI.

**URL**: http://localhost:8080/swagger/index.html

### Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/menus` | Create new menu |
| GET | `/api/menus` | Get all menus as tree |
| GET | `/api/menus/:id` | Get menu by ID |
| PUT | `/api/menus/:id` | Update menu |
| DELETE | `/api/menus/:id` | Delete menu |
| PATCH | `/api/menus/:id/move` | Move menu to new parent |

### Request/Response Examples

#### Create Menu

```bash
curl -X POST http://localhost:8080/api/menus \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Main Menu",
    "depth": 0,
    "order": 1
  }'
```

Response:
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "name": "Main Menu",
  "depth": 0,
  "order": 1
}
```

#### Create Child Menu

```bash
curl -X POST http://localhost:8080/api/menus \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Sub Menu",
    "parent_id": "550e8400-e29b-41d4-a716-446655440000",
    "depth": 1,
    "order": 1
  }'
```

#### Get All Menus (Tree Structure)

```bash
curl http://localhost:8080/api/menus
```

Response:
```json
[
  {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "name": "Main Menu",
    "depth": 0,
    "order": 1,
    "children": [
      {
        "id": "660e8400-e29b-41d4-a716-446655440001",
        "name": "Sub Menu",
        "depth": 1,
        "order": 1,
        "children": []
      }
    ]
  }
]
```

#### Move Menu

```bash
curl -X PATCH http://localhost:8080/api/menus/660e8400-e29b-41d4-a716-446655440001/move \
  -H "Content-Type: application/json" \
  -d '{
    "parent_id": "770e8400-e29b-41d4-a716-446655440002",
    "order": 2
  }'
```

## Project Structure

```
backend/
├── cmd/server/
│   └── main.go           # Application entry point
├── internal/
│   ├── config/          # Configuration management
│   │   └── config.go
│   ├── database/        # Database connection
│   │   ├── migration.go  # Auto migration
│   │   └── postgres.go   # PostgreSQL connection
│   ├── docs/            # Swagger generated docs
│   │   ├── docs.go
│   │   ├── swagger.json
│   │   └── swagger.yaml
│   ├── domain/
│   │   ├── entities/     # Database models
│   │   │   └── menu.go
│   │   ├── repository/   # Repository interface
│   │   │   └── menu.go
│   │   └── service/     # Service interface
│   │       └── menu.go
│   ├── handler/          # HTTP handlers
│   │   ├── menu.go
│   │   └── types.go
│   ├── repository/       # Repository implementation
│   │   └── menu.go
│   └── service/          # Service implementation
│       └── menu.go
├── config.yaml           # Configuration file
├── Dockerfile
├── docker-compose.yaml
└── go.mod
```

## Available Commands

```bash
# Build binary
go build -o server ./cmd/server/main.go

# Run tests
go test ./...

# Run with verbose test output
go test -v ./...

# Run specific test
go test -v ./internal/service/...

# Generate Swagger docs
go run github.com/swaggo/swag/cmd/swag init -g cmd/server/main.go -o internal/docs

# Clean build cache
go clean
```

## Troubleshooting

### Database Connection Failed

**Error**: `Failed to connect database`

**Solution**:
1. Pastikan PostgreSQL running: `pg_isready -U postgres`
2. Cek credentials di `config.yaml`
3. Pastikan database `menu_db` sudah dibuat

### Port Already in Use

**Error**: `listen tcp :8080: bind: address already in use`

**Solution**:
```bash
# Windows
netstat -ano | findstr :8080
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :8080
kill -9 <PID>
```

### Migration Failed

**Error**: `Failed to run migration`

**Solution**:
1. Pastikan database exists
2. Cek user权限 (privileges)
3. Check database connection string

### Swagger Not Loading

**Error**: `404 Not Found` pada `/swagger/index.html`

**Solution**:
1. Regenerate swagger docs:
   ```bash
   go run github.com/swaggo/swag/cmd/swag init -g cmd/server/main.go -o internal/docs
   ```
2. Restart server

## Environment Variables

| Variable | Default | Required | Description |
|----------|---------|----------|-------------|
| `DB_HOST` | localhost | Yes | PostgreSQL host |
| `DB_PORT` | 5432 | Yes | PostgreSQL port |
| `DB_USER` | postgres | Yes | Database username |
| `DB_PASSWORD` | - | Yes | Database password |
| `DB_NAME` | menu_db | Yes | Database name |

## Docker Deployment

Untuk deployment dengan Docker, lihat [DOCKER.md](DOCKER.md)

## License

MIT
