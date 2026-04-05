# Hierarchical Menu Tree System

REST API dan Frontend untuk mengelola struktur menu hierarkis dengan mudah.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Backend | Go 1.25, Gin Framework |
| Frontend | Next.js, TypeScript |
| Database | PostgreSQL |
| Documentation | Swagger/OpenAPI |
| Container | Docker, Docker Compose |

## Project Structure

```
Hierarchical menu tree system/
├── backend/                 # Go REST API
│   ├── cmd/server/         # Application entry point
│   ├── internal/           # Application code
│   │   ├── config/         # Configuration
│   │   ├── database/        # Database connection & migration
│   │   ├── docs/           # Swagger documentation
│   │   ├── domain/         # Domain models & interfaces
│   │   ├── handler/        # HTTP handlers
│   │   ├── repository/     # Data access layer
│   │   └── service/        # Business logic
│   ├── Dockerfile          # Docker configuration
│   ├── docker-compose.yaml # Docker Compose setup
│   ├── README.md           # Backend documentation
│   └── DOCKER.md           # Docker deployment guide
└── frontend/               # Next.js Frontend
    ├── src/                # Source code
    └── README.md           # Frontend documentation
```

## Documentation

### Backend Development

Panduan lengkap untuk pengembangan backend secara lokal.

📖 **Lihat**: [backend/README.md](backend/README.md)

Topik yang covered:
- Setup lokal (Go, PostgreSQL)
- Konfigurasi database
- Menjalankan server
- API Documentation (Swagger)
- Troubleshooting

### Docker Deployment

Deploy aplikasi dengan Docker Compose.

📖 **Lihat**: [backend/DOCKER.md](backend/DOCKER.md)

Topik yang covered:
- Quick start dengan Docker
- Environment variables
- Services architecture
- Troubleshooting

### Frontend Development

📖 **Lihat**: [frontend/README.md](frontend/README.md)

Topik yang covered:
- Setup lokal (Node.js, npm)
- Menjalankan development server
- Tech stack overview
- Project structure (Clean Architecture)
- Available scripts
- Troubleshooting

### Frontend Docker Deployment

📖 **Lihat**: [frontend/DOCKER.md](frontend/DOCKER.md)

Topik yang covered:
- Quick start dengan Docker
- Environment variables
- Connecting to Backend
- Troubleshooting

## Quick Start

### Prerequisites

- Go 1.25+
- Node.js 20+
- npm 10+
- PostgreSQL 16+
- Docker & Docker Compose (opsional)

### 1. Backend Only (Local Development)

```bash
cd backend

# Install dependencies
go mod download

# Configure database (edit config.yaml)
# DB_HOST=localhost
# DB_PORT=5432
# DB_USER=postgres
# DB_PASSWORD=your_password
# DB_NAME=menu_db

# Run server
go run ./cmd/server/main.go
```

### 2. Backend with Docker

```bash
cd backend

# Start services (backend + postgres)
docker-compose up -d

# Access API
http://localhost:8080

# Access Swagger UI
http://localhost:8080/swagger/index.html
```

### 3. Frontend Only (Local Development)

```bash
cd frontend

# Install dependencies
npm install

# Run development server
npm run dev
```

Buka http://localhost:3000

### 4. Frontend with Docker

```bash
cd frontend

# Build and run
docker build -t menu-frontend .
docker run -p 3000:3000 menu-frontend
```

## Video Demonstrations

Video demonstrasi untuk melihat aplikasi dalam aksi.

### Demo Videos

| Video | Description |
|-------|-------------|
| [Menu Dashboard Overview](./videos/demo-menu-dashboard.mp4) | Overview fitur dashboard menu |
| [Add Menu](./videos/demo-add-menu.mp4) | Cara menambahkan menu baru |
| [Update Menu](./videos/demo-update-menu.mp4) | Cara mengupdate nama dan parent menu |
| [Delete Menu](./videos/demo-delete-menu.mp4) | Cara menghapus menu dengan konfirmasi |
| [Full Workflow](./videos/demo-full-workflow.mp4) | Demo lengkap semua fitur |

### Cara Menambahkan Video

1. Buat folder `videos/` di root project
2. Letakkan file video dengan format yang didukung:
   - `.mp4` (recommended)
   - `.webm`
   - `.mov`
3. Nama file video sesuaikan dengan pola: `demo-[nama-fitur].mp4`
4. Update tabel di atas dengan link video yang benar

### Contoh Struktur Folder

```
Hierarchical menu tree system/
├── videos/
│   ├── demo-menu-dashboard.mp4
│   ├── demo-add-menu.mp4
│   ├── demo-update-menu.mp4
│   ├── demo-delete-menu.mp4
│   └── demo-full-workflow.mp4
├── README.md
├── backend/
└── frontend/
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/menus` | Create menu |
| GET | `/api/menus` | Get all menus (tree) |
| GET | `/api/menus/:id` | Get menu by ID |
| PUT | `/api/menus/:id` | Update menu |
| DELETE | `/api/menus/:id` | Delete menu |
| PATCH | `/api/menus/:id/move` | Move menu |

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `DB_HOST` | localhost | PostgreSQL host |
| `DB_PORT` | 5432 | PostgreSQL port |
| `DB_USER` | postgres | Database user |
| `DB_PASSWORD` | - | Database password |
| `DB_NAME` | menu_db | Database name |

## License

MIT
