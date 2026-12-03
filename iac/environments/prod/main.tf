resource "azurerm_resource_group" "this" {
  name     = "rg-taqweem-prod"
  location = var.location
  tags     = local.tags
}
