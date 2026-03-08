#!/bin/bash
# Start Minikube with required addons

set -e

echo "Starting Minikube..."
minikube start

echo "Enabling addons..."
minikube addons enable ingress
minikube addons enable default-storageclass

echo "Using Minikube Docker daemon..."
eval $(minikube docker-env)

echo "Building images..."
docker build -t ecommerce-frontend:latest ./frontend
docker build -t ecommerce-backend:latest ./backend

echo "Installing Helm chart..."
helm upgrade --install ecommerce ./helm-chart -n default

echo "Waiting for pods..."
kubectl wait --for=condition=ready pod -l app.kubernetes.io/name=ecommerce-platform --timeout=120s || true

kubectl get pods
echo ""
echo "Access: kubectl port-forward svc/ecommerce-platform-frontend 3000:3000"
echo "Then: http://localhost:3000"
