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

The app uses an Ingress resource routed by the Traefik controller. The app itself is exposed as an internal ClusterIP service; Traefik owns the public LoadBalancer and Azure DNS label `jency-wedding-invitation`. Azure maps the hostname to the controller's current public IP, so there is no need to manage an IP address or buy a domain. The URL is:

`http://jency-wedding-invitation.eastus.cloudapp.azure.com/`

Azure DNS labels must be unique in their region. If this label is already taken, change `service.annotations.service.beta.kubernetes.io/azure-dns-label-name` in `deploy/helm/traefik-values.yaml` and the matching hostname in the Terraform variable and invitation Helm values.

1. If you have not created the AKS cluster yet, review the Terraform plan and apply it from `az_tf`:

   ```sh
   terraform init
   terraform plan
   terraform apply
   ```

   This modifies Azure resources and may incur charges. Do not apply until you have reviewed the plan and confirmed the selected subscription and cluster.

   Terraform also reports the expected invitation URL:

   ```sh
   terraform output -raw wedding_invitation_url
   ```

   The DNS label itself is applied to the Traefik LoadBalancer service by Helm; this Terraform output does not create a public IP or DNS resource.

2. Push this repository to GitHub. Under **Settings → Secrets and variables → Actions**, add variables `AKS_RESOURCE_GROUP`, `AKS_CLUSTER_NAME`, and `WEDDING_DOCKERHUB_IMAGE` (a public Docker Hub repository). Add secrets `AZURE_CREDENTIALS`, `DOCKERHUB_USERNAME`, and `DOCKERHUB_TOKEN`.
3. Run **Build and deploy wedding invitation**, or push a change to the invitation or Helm chart on `main` or `deploy`. The workflow builds and publishes the image, deploys the app to the `wedding-invitation` namespace, and installs the Traefik ingress controller with the Azure DNS label.
4. Open the Azure hostname printed by the workflow. You can find the controller's public IP with `kubectl get service traefik --namespace traefik`.
5. To remove the app and ingress controller, run the workflow manually and select **uninstall**. It removes both Helm releases and the Docker Hub pull secret, which also releases the ingress LoadBalancer and Azure DNS label. The namespaces, AKS cluster, and Docker Hub images are left in place.

The cluster, Traefik controller, and LoadBalancer service must remain running for the page to be available. Azure AKS nodes and load balancer resources may incur ongoing costs. The hostname uses HTTP; HTTPS requires a TLS certificate and domain configuration.
