variable "location" {
  default = "eastus"
}

variable "wedding_invitation_dns_label" {
  description = "Azure DNS label configured on the wedding invitation AKS service."
  type        = string
  default     = "jency-wedding-invitation"
}

variable "cluster_name" {
  default = "aks-cluster"
}
variable "node_vm_size" {
  default = "Standard_D2nds_v6"
}
