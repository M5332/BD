#!/usr/bin/env bash
# One-time cluster setup: cert-manager + Traefik + Let's Encrypt issuer.
# Run from the repo root. Needs: az (logged in), helm, kubectl. Azure Cloud Shell has all three.
set -euo pipefail

RG="${RG:-rg-wedding}"
CLUSTER="${CLUSTER:-aks-wedding}"

az aks get-credentials -g "$RG" -n "$CLUSTER" --overwrite-existing

helm repo add jetstack https://charts.jetstack.io
helm repo add traefik https://traefik.github.io/charts
helm repo update

helm upgrade --install cert-manager jetstack/cert-manager \
  -n cert-manager --create-namespace --set crds.enabled=true --wait

helm upgrade --install traefik traefik/traefik \
  -n traefik --create-namespace -f helm/traefik-values.yaml --wait

kubectl apply -f k8s/bootstrap/cluster-issuer.yaml

echo
echo "Done. Public IP / DNS (wait until EXTERNAL-IP is not <pending>):"
kubectl get svc -n traefik traefik
