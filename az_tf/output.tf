output "kube_config" {
  value     = azurerm_kubernetes_cluster.aks.kube_config_raw
  sensitive = true
}

output "aks_cluster_name" {
  value = azurerm_kubernetes_cluster.aks.name
}

output "wedding_invitation_public_ip" {
  description = "Static public IP for the wedding invitation LoadBalancer service."
  value       = azurerm_public_ip.wedding_invitation.ip_address
}
