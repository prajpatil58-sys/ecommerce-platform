# Build and deploy to Minikube
# Run from project root

param(
    [switch]$SkipBuild,
    [switch]$SkipInstall
)

$ErrorActionPreference = "Stop"

Write-Host "=== E-Commerce Platform - Build & Deploy ===" -ForegroundColor Cyan

# 1. Use Minikube Docker
Write-Host "`nUsing Minikube Docker daemon..." -ForegroundColor Yellow
minikube -p minikube docker-env --shell powershell | Invoke-Expression

if (-not $SkipBuild) {
    Write-Host "`nBuilding Docker images..." -ForegroundColor Yellow
    docker build -t ecommerce-frontend:latest .\frontend
    docker build -t ecommerce-backend:latest .\backend
}

if (-not $SkipInstall) {
    Write-Host "`nInstalling Helm chart..." -ForegroundColor Yellow
    helm upgrade --install ecommerce .\helm-chart -n default
}

Write-Host "`nWaiting for pods..." -ForegroundColor Yellow
kubectl wait --for=condition=ready pod -l app.kubernetes.io/name=ecommerce-platform --timeout=120s 2>$null

Write-Host "`n=== Deployment complete ===" -ForegroundColor Green
kubectl get pods
Write-Host "`nAccess via: kubectl port-forward svc/ecommerce-platform-frontend 3000:3000"
Write-Host "Then open: http://localhost:3000"
