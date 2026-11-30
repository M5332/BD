output "kube_config" {
  value     = azurerm_kubernetes_cluster.aks.kube_config_raw
  sensitive = true
}

output "aks_cluster_name" {
  value = azurerm_kubernetes_cluster.aks.name
}

output "wedding_invitation_url" {
  description = "Expected URL for the Azure DNS label configured by the AKS Helm service."
  value       = "http://${var.wedding_invitation_dns_label}.${var.location}.cloudapp.azure.com/"
}
