variable "azure_subscription_id" {
  description = "Azure subscription ID"
  type        = string
}

variable "location" {
  description = "Azure region for all resources"
  type        = string
  default     = "centralindia"
}

locals {
  tags = {
    environment = "prod"
    project     = "taqweem"
    managed_by  = "terraform"
  }
}
