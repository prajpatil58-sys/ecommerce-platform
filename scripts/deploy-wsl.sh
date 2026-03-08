#!/bin/bash
PROJECT_DIR="/mnt/c/Users/Admin/Documents/ecommerce-platform"
cd "$PROJECT_DIR"
eval $(minikube docker-env)
echo "Building frontend..."
docker build -t ecommerce-frontend:latest ./frontend
echo "Building backend..."
docker build -t ecommerce-backend:latest ./backend
echo "Installing Helm chart..."
helm upgrade --install ecommerce ./helm-chart -n default
kubectl wait --for=condition=ready pod -l app.kubernetes.io/name=ecommerce-platform --timeout=180s 2>/dev/null || true
kubectl get pods
