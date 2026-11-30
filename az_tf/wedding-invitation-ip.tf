resource "azurerm_public_ip" "wedding_invitation" {
  name                = "wedding-invitation-ip"
  resource_group_name = azurerm_kubernetes_cluster.aks.node_resource_group
  location            = azurerm_kubernetes_cluster.aks.location
  allocation_method   = "Static"
  sku                 = "Standard"
}

resource "azurerm_role_assignment" "wedding_invitation_ip" {
  scope                = azurerm_public_ip.wedding_invitation.id
  role_definition_name = "Network Contributor"
  principal_id         = azurerm_kubernetes_cluster.aks.identity[0].principal_id
}
