# Frontend - Hierarchical Menu Tree System

Frontend React/Next.js untuk mengelola struktur menu hierarkis dengan fitur drag & drop.

## Prerequisites

- **Node.js** 20.x atau lebih tinggi
- **npm** 10.x atau lebih tinggi
- **Backend API** running di `http://localhost:8080`

## Setup Local Development

### 1. Clone dan Install Dependencies

```bash
# Clone repository (jika belum)
git clone <repository-url>
cd "Hierarchical menu tree system/frontend"

# Install dependencies
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

## Tech Stack

| Technology | Description |
|------------|-------------|
| **Next.js** 16 | React framework dengan App Router |
| **React** 19 | UI library |
| **TypeScript** 5 | Type safety |
| **TailwindCSS** 4 | Utility-first CSS framework |
| **@dnd-kit** | Drag & drop functionality |
| **Axios** | HTTP client |

## Project Structure

Clean Architecture dengan separation of concerns:

```
frontend/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Home page
│   │   └── globals.css        # Global styles
│   ├── domain/                # Domain Layer
│   │   ├── entities/          # Data models
│   │   │   └── menu.ts       # Menu entity interface
│   │   └── repositories/       # Repository interfaces
│   │       └── menu.repository.ts
│   ├── application/           # Application Layer
│   │   ├── dto/              # Data Transfer Objects
│   │   │   └── menu.dto.ts
│   │   └── usecases/         # Business logic
│   │       └── menu.usecase.ts
│   ├── infrastructure/        # Infrastructure Layer
│   │   ├── menuApi.ts        # API client (axios)
│   │   └── repositories/     # Repository implementations
│   │       └── menu.repository.ts
│   └── presentation/          # Presentation Layer
│       ├── components/        # React components
│       │   ├── MenuDashboard.tsx
│       │   ├── MenuForm.tsx
│       │   ├── AddMenuModal.tsx
│       │   ├── DeleteConfirmationModal.tsx
│       │   ├── DndTree.tsx
│       │   ├── SortableMenuItem.tsx
│       │   ├── Sidebar.tsx
│       │   ├── Breadcrumb.tsx
│       │   └── Toast.tsx
│       └── hooks/            # React hooks
│           └── useMenu.ts
├── public/                    # Static assets
├── next.config.ts            # Next.js configuration
├── tailwind.config.ts        # TailwindCSS configuration
└── tsconfig.json            # TypeScript configuration
```

## Available Scripts

```bash
# Development server (hot reload)
npm run dev

# Production build
npm run build

# Start production server
npm start

# Lint code
npm run lint

# Start production server on custom port
PORT=3001 npm start
```

## Features

### Menu Management

- **Create Menu**: Tambah root menu atau child menu
- **Read Menu**: Lihat semua menu dalam tree structure
- **Update Menu**: Edit nama menu
- **Delete Menu**: Hapus menu dengan konfirmasi (cascade ke child)

### Tree View

- **Expand/Collapse**: Toggle visibility children
- **Drag & Drop**: Pindahkan menu dengan drag
- **Select**: Klik menu untuk melihat detail

### UI Components

- **Sidebar**: Navigation menu
- **MenuForm**: Form edit menu details
- **AddMenuModal**: Modal untuk tambah menu baru
- **DeleteConfirmationModal**: Konfirmasi sebelum delete
- **Toast**: Notification system

## API Configuration

Frontend terhubung ke backend API di `http://localhost:8080/api`.

Edit file `src/infrastructure/menuApi.ts` untuk mengubah API URL:

```typescript
const api = axios.create({
    baseURL: "http://localhost:8080/api",  // Ubah jika perlu
});
```

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | 3000 | Port untuk development server |
| `NEXT_PUBLIC_API_URL` | http://localhost:8080/api | Backend API URL |

## Troubleshooting

### Port Already in Use

**Error**: `Port 3000 is already in use`

**Solution**:
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :3000
kill -9 <PID>

# Atau gunakan port lain
PORT=3001 npm run dev
```

### API Connection Failed

**Error**: `Network Error` atau `Failed to fetch menus`

**Solution**:
1. Pastikan backend running di port 8080
2. Cek CORS configuration di backend
3. Verifikasi database connection

### Build Errors

**Error**: TypeScript or ESLint errors

**Solution**:
```bash
# Clear Next.js cache
rm -rf .next

# Reinstall dependencies
rm -rf node_modules
npm install

# Run lint
npm run lint
```

### Module Not Found

**Error**: `Cannot find module '@/domain/entities'`

**Solution**:
1. Cek `tsconfig.json` path aliases
2. Pastikan semua dependencies terinstall
3. Restart development server

## Docker Deployment

Untuk deployment dengan Docker, lihat [DOCKER.md](DOCKER.md)

## Related Documentation

- [Backend README](../backend/README.md) - Backend API documentation
- [Backend DOCKER.md](../backend/DOCKER.md) - Backend Docker deployment
- [Swagger API Docs](http://localhost:8080/swagger/index.html) - Interactive API documentation

## License

MIT
