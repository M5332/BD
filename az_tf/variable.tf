variable "location" {
  default = "eastus"
}

variable "cluster_name" {
  default = "aks-cluster"
}
variable "node_vm_size" {
  default = "Standard_D2nds_v6"

}

variable "dns_zone_name" {
  description = "Optional DNS zone name, such as example.com. Leave empty to skip DNS resources."
  type        = string
  default     = ""
}

variable "dns_record_name" {
  description = "DNS record label for the invitation site, or @ for the zone apex."
  type        = string
  default     = "invitation"
}
