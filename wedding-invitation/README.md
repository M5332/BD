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

## Stable public URL on AKS

The site is exposed through an Azure LoadBalancer service bound to a static Standard public IP. The IP remains stable while the Azure resource is retained. It is an IP-based URL (`http://<IP>`), not a memorable hostname; using a custom domain later will require owning a domain and adding DNS.

1. From `az_tf`, review the Terraform plan and apply it to create the static public IP and grant the AKS identity permission to use it:

   ```sh
   terraform init
   terraform plan
   terraform apply
   terraform output wedding_invitation_public_ip
   ```

   This modifies Azure resources and may incur charges. Do not apply until you have reviewed the plan and confirmed the selected subscription and cluster.

2. Push this repository to GitHub. Under **Settings → Secrets and variables → Actions**, add variables `AKS_RESOURCE_GROUP`, `AKS_CLUSTER_NAME`, and `WEDDING_DOCKERHUB_IMAGE` (a public Docker Hub repository). Add secrets `AZURE_CREDENTIALS`, `DOCKERHUB_USERNAME`, and `DOCKERHUB_TOKEN`.
3. Run **Build and deploy wedding invitation**, or push a change to the invitation or Helm chart on `main` or `deploy`. The workflow builds and publishes the image, then installs the chart to the `wedding-invitation` namespace.
4. Open `http://<static-IP>` using the Terraform output or the URL printed by the workflow.

The cluster and static IP must remain running for the page to be available. Azure AKS nodes and the public IP may incur ongoing costs.
