# Wedding invitation

A static, responsive invitation site served by Nginx and deployed to AKS. The page uses editable placeholder details until you personalize `invitation.js`.

## Personalize and preview

1. Edit `invitation.js` with the names, wedding date, venue, address, and optional RSVP email.
2. Build and run the site locally:

   ```sh
   docker build -t wedding-invitation:local .
   docker run --rm -p 8080:8080 wedding-invitation:local
   ```

3. Open `http://localhost:8080`.

## Public URL on AKS

The site is exposed through an Azure LoadBalancer service. AKS provisions its public IP dynamically, so the IP-based URL (`http://<IP>`) may change if the service is recreated. A custom domain requires owning a domain and configuring DNS.

1. If you have not created the AKS cluster yet, review the Terraform plan and apply it from `az_tf`:

   ```sh
   terraform init
   terraform plan
   terraform apply
   ```

   This modifies Azure resources and may incur charges. Do not apply until you have reviewed the plan and confirmed the selected subscription and cluster.

2. Push this repository to GitHub. Under **Settings → Secrets and variables → Actions**, add variables `AKS_RESOURCE_GROUP`, `AKS_CLUSTER_NAME`, and `WEDDING_DOCKERHUB_IMAGE` (a public Docker Hub repository). Add secrets `AZURE_CREDENTIALS`, `DOCKERHUB_USERNAME`, and `DOCKERHUB_TOKEN`.
3. Run **Build and deploy wedding invitation**, or push a change to the invitation or Helm chart on `main` or `deploy`. The workflow builds and publishes the image, then installs the chart to the `wedding-invitation` namespace.
4. Open the public IP URL printed by the workflow. You can also find it with `kubectl get service wedding-invitation --namespace wedding-invitation`.

The cluster and LoadBalancer service must remain running for the page to be available. Azure AKS nodes and load balancer resources may incur ongoing costs.
