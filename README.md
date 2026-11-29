# Wedding invitation on AKS

Angular app -> Docker image (Docker Hub) -> AKS, with HTTPS and a fixed URL.
Terraform state is stored in Azure Storage (`lab` / `mytf` / `tfstate` / `aks.tfstate`).

```
git push -> GitHub Actions -> build image -> Docker Hub
                           -> deploy to AKS -> Traefik (public IP + DNS label) -> HTTPS
Terraform -> Resource group + AKS (one time)
```

## What is in the package

| Path | Purpose |
|---|---|
| `src/main.ts`, `src/app/invitation.component.ts`, `src/styles.scss` | The invitation page (countdown, venue, events, WhatsApp RSVP) |
| `Dockerfile`, `nginx.conf`, `.dockerignore` | Container build |
| `terraform/` | Resource group + AKS, remote state backend |
| `helm/traefik-values.yaml` | Traefik config with the Azure DNS label |
| `scripts/bootstrap.sh` | One-time install of cert-manager, Traefik and the Let's Encrypt issuer |
| `k8s/` | Deployment, Service, Ingress (deployed by the pipeline) |
| `k8s/bootstrap/cluster-issuer.yaml` | Let's Encrypt issuer (applied once by bootstrap.sh) |
| `.github/workflows/deploy.yml` | Build, push and deploy on every push to `main` |
| `.github/workflows/infra.yml` | Optional: run Terraform from GitHub (manual trigger) |

## Step 1: Create the Angular project and add the package

```bash
npm install -g @angular/cli
ng new wedding-invite --routing=false --style=scss --ssr=false
cd wedding-invite
```

Unzip this package and copy everything into the `wedding-invite` folder, overwriting `src/main.ts` and `src/styles.scss`.
Then add the Terraform ignore rules and test:

```bash
cat .gitignore.append >> .gitignore && rm .gitignore.append
ng serve
```

Open http://localhost:4200. The project name must be `wedding-invite` (the Dockerfile copies `dist/wedding-invite/browser`).

## Step 2: Edit your details

1. `src/app/invitation.component.ts`: names, date, venue, map link, WhatsApp number, events (top of the file).
2. `k8s/bootstrap/cluster-issuer.yaml`: your real email.
3. DNS label `manoj-wedding`: pick your own if you like. It must be changed in **three places** to the same value:
   `helm/traefik-values.yaml`, and both `host` lines in `k8s/ingress.yaml`
   (URL format: `<label>.centralindia.cloudapp.azure.com`).

## Step 3: Azure prerequisites

```bash
az login
az account set --subscription <SUBSCRIPTION_ID>

# Make sure the state container exists
az storage container create --name tfstate --account-name mytf --auth-mode login

# One service principal for GitHub (Contributor on the subscription so it can create the resource group)
az ad sp create-for-rbac --name gh-wedding --role Contributor \
  --scopes /subscriptions/<SUBSCRIPTION_ID> --sdk-auth
```

Keep the JSON output. You need it in Step 6.

## Step 4: Create the cluster (Terraform)

```bash
cd terraform
terraform init
terraform apply -var="subscription_id=<SUBSCRIPTION_ID>"
cd ..
```

If `Standard_B2s` is not available in the region, add `-var="node_vm_size=Standard_B2ms"` or another size.
The state file is now stored in the `mytf` storage account, so you can also run Terraform from GitHub (`infra.yml`).

## Step 5: Install Traefik, cert-manager and the issuer (once)

```bash
./scripts/bootstrap.sh
```

Wait until the `EXTERNAL-IP` shows an IP. Your fixed URL is now `<label>.centralindia.cloudapp.azure.com`.

## Step 6: GitHub and Docker Hub

1. Docker Hub: create a **public** repository named `wedding-invite` and an access token (Account settings > Security).
   (A private repo needs an `imagePullSecret` in the Deployment.)
2. GitHub: create a repo, then add these under Settings > Secrets and variables > Actions:

| Secret | Value |
|---|---|
| `DOCKERHUB_USERNAME` | your Docker Hub username |
| `DOCKERHUB_TOKEN` | the Docker Hub access token |
| `AZURE_CREDENTIALS` | the full JSON from `az ad sp create-for-rbac --sdk-auth` |
| `ARM_CLIENT_ID` | `clientId` from that JSON (only for infra.yml) |
| `ARM_CLIENT_SECRET` | `clientSecret` from that JSON (only for infra.yml) |
| `ARM_TENANT_ID` | `tenantId` from that JSON (only for infra.yml) |
| `ARM_SUBSCRIPTION_ID` | `subscriptionId` from that JSON (only for infra.yml) |

## Step 7: Deploy

```bash
git init
git add .
git commit -m "wedding invitation"
git branch -M main
git remote add origin https://github.com/<you>/wedding-invite.git
git push -u origin main
```

The `build-and-deploy` workflow builds the image, pushes it to Docker Hub and deploys to AKS.

## Step 8: Check

```bash
kubectl get pods
kubectl get certificate        # READY must be True (1-2 minutes)
```

Open `https://<label>.centralindia.cloudapp.azure.com`.

## Custom domain (optional)

1. Buy a domain and add a CNAME: `www` -> `<label>.centralindia.cloudapp.azure.com`.
2. In `k8s/ingress.yaml`, change both host values to `www.yourdomain.com` and push.

## Troubleshooting

| Problem | Check |
|---|---|
| Certificate not ready | `kubectl describe certificate wedding-tls`, `kubectl get challenges -A`. Port 80 must be reachable, and the host must resolve to the Traefik IP. |
| DNS label error from Azure | The label is already taken in that region. Pick another and update the three places, then `helm upgrade` again (re-run `bootstrap.sh`). |
| `ImagePullBackOff` | The Docker Hub repo is private or the username secret is wrong. |
| Site not opening, IP pending | `kubectl describe svc -n traefik traefik` to see Azure load balancer events. |
| Terraform backend error | The `tfstate` container must exist and your login needs access to the storage account. If the account is in another subscription, add `subscription_id` to the backend block. |

## Cost and cleanup

One B2s node costs roughly 3,000 to 4,000 INR per month. After the wedding:

```bash
cd terraform
terraform destroy -var="subscription_id=<SUBSCRIPTION_ID>"
```
