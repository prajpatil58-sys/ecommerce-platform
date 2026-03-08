# E-Commerce Platform - Production-Grade 3-Tier Application

A professional Amazon-like e-commerce platform designed for Kubernetes deployment on Minikube.

## Architecture Diagram

```
                                    ┌─────────────────────────────────────────────┐
                                    │              Ingress Controller             │
                                    │         (Minikube / NGINX Ingress)          │
                                    └───────────────────┬─────────────────────────┘
                                                        │
                                                        │ HTTPS/HTTP
                                                        ▼
┌───────────────────────────────────────────────────────────────────────────────────────────────┐
│                              PRESENTATION LAYER (Tier 1)                                       │
│  ┌─────────────────────────────────────────────────────────────────────────────────────────┐  │
│  │                    Frontend Service (ClusterIP: 3000)                                    │  │
│  │                    Next.js + React + TailwindCSS                                         │  │
│  │                    Deployment (2 replicas)                                               │  │
│  └─────────────────────────────────────────────────────────────────────────────────────────┘  │
└───────────────────────────────────────────────────────────────────────────────────────────────┘
                                                        │
                                                        │ REST API
                                                        ▼
┌───────────────────────────────────────────────────────────────────────────────────────────────┐
│                              APPLICATION LAYER (Tier 2)                                        │
│  ┌─────────────────────────────────────────────────────────────────────────────────────────┐  │
│  │                    Backend Service (ClusterIP: 8000)                                     │  │
│  │                    Node.js + Express API                                                 │  │
│  │                    - Auth (login/register)                                               │  │
│  │                    - Products CRUD                                                       │  │
│  │                    - Cart, Orders                                                        │  │
│  │                    Deployment (2 replicas)                                               │  │
│  └─────────────────────────────────────────────────────────────────────────────────────────┘  │
└───────────────────────────────────────────────────────────────────────────────────────────────┘
                                                        │
                                                        │ PostgreSQL (TCP 5432)
                                                        ▼
┌───────────────────────────────────────────────────────────────────────────────────────────────┐
│                              DATA LAYER (Tier 3)                                               │
│  ┌─────────────────────────────────────────────────────────────────────────────────────────┐  │
│  │                    PostgreSQL Service (ClusterIP: 5432)                                  │  │
│  │                    StatefulSet (1 replica)                                               │  │
│  │                    PVC → Persistent Volume                                              │  │
│  └─────────────────────────────────────────────────────────────────────────────────────────┘  │
└───────────────────────────────────────────────────────────────────────────────────────────────┘
```

## Communication Flow

| Component | Protocol | Port | Description |
|-----------|----------|------|-------------|
| User → Ingress | HTTP/HTTPS | 80/443 | External traffic enters |
| Ingress → Frontend | HTTP | 3000 | Routes to frontend service |
| Frontend → Backend | HTTP/REST | 8000 | API calls via `NEXT_PUBLIC_API_URL` |
| Backend → PostgreSQL | TCP | 5432 | Database connection via `DATABASE_URL` |

## Technology Stack

- **Frontend**: Next.js 14, React 18, TailwindCSS
- **Backend**: Node.js, Express, JWT authentication
- **Database**: PostgreSQL 16
- **Container**: Docker multi-stage builds
- **Orchestration**: Kubernetes (Minikube)
- **Package Manager**: Helm 3

## Project Structure

```
ecommerce-platform/
├── frontend/                 # Next.js application
│   ├── src/
│   │   ├── app/
│   │   ├── components/
│   │   └── lib/
│   ├── Dockerfile
│   └── package.json
├── backend/                  # Express API
│   ├── src/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── models/
│   │   └── middleware/
│   ├── Dockerfile
│   └── package.json
├── database/                 # Database init scripts
│   └── init.sql
├── helm-chart/               # Helm deployment
│   ├── Chart.yaml
│   ├── values.yaml
│   └── templates/
├── k8s/                      # Raw K8s manifests (optional)
├── docker/                   # Docker Compose for local dev (optional)
└── README.md
```

## Prerequisites

- Docker Desktop
- Minikube
- kubectl
- Helm 3

## Quick Start - Deploy to Minikube

### 1. Start Minikube

```bash
minikube start
minikube addons enable ingress
minikube addons enable default-storageclass
```

### 2. Build Docker Images

```bash
# Set Docker to use Minikube's Docker daemon
eval $(minikube docker-env)

# Build images
docker build -t ecommerce-frontend:latest ./frontend
docker build -t ecommerce-backend:latest ./backend
```

### 3. Load Images into Minikube

```bash
# If using Minikube's Docker daemon, images are already available
# Otherwise load explicitly:
minikube image load ecommerce-frontend:latest
minikube image load ecommerce-backend:latest
```

### 4. Install Helm Chart

```bash
helm install ecommerce ./helm-chart -n default
```

### 5. Verify Deployment

```bash
kubectl get pods
kubectl get svc
kubectl get ingress
```

### 6. Access the Application

**Option A: Port-forward (works immediately)**
```bash
# Frontend
kubectl port-forward svc/ecommerce-platform-frontend 3000:3000 &

# Backend (for API calls from browser - frontend uses internal ClusterIP)
kubectl port-forward svc/ecommerce-platform-backend 8000:8000 &
```
Open: http://localhost:3000

**Option B: Ingress (Minikube)**
```bash
# Add to C:\Windows\System32\drivers\etc\hosts: 127.0.0.1 ecommerce.local
minikube tunnel   # Run in separate terminal (requires admin)
```
Then open: http://ecommerce.local

**Important for frontend→backend calls:** The frontend is built with `NEXT_PUBLIC_API_URL` pointing to the backend ClusterIP service. For browser requests, the frontend makes API calls from the user's browser—so the browser must reach the backend. Use port-forward for both, or ensure Ingress routes `/api` to backend.

## Customizing with Helm Values

```bash
helm install ecommerce ./helm-chart \
  --set frontend.replicaCount=3 \
  --set backend.replicaCount=3 \
  --set postgres.auth.password=mySecurePassword \
  --set frontend.image.tag=v1.0.0
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | User registration |
| POST | /api/auth/login | User login |
| GET | /api/products | List products (supports search) |
| GET | /api/products/:id | Get product by ID |
| POST | /api/products | Create product (admin) |
| PUT | /api/products/:id | Update product (admin) |
| DELETE | /api/products/:id | Delete product (admin) |
| POST | /api/cart | Add to cart |
| GET | /api/cart | Get cart |
| POST | /api/orders | Place order |
| GET | /api/orders | List user orders |

## Environment Variables

### Frontend
- `NEXT_PUBLIC_API_URL`: Backend API base URL (e.g., `http://backend:8000`)

### Backend
- `PORT`: Server port (default: 8000)
- `DATABASE_URL`: PostgreSQL connection string
- `JWT_SECRET`: Secret for JWT signing

### PostgreSQL
- `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB`

## Uninstall

```bash
helm uninstall ecommerce
minikube delete
```

## License

MIT
# ecommerce-platform
