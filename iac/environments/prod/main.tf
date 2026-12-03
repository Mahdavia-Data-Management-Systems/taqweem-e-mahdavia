resource "azurerm_resource_group" "this" {
  name     = "rg-taqweem-prod"
  location = var.location
  tags     = local.tags
}

module "keyvault" {
  source = "../../modules/azure/keyvault"

  name                = "kv-taqweem-prod"
  resource_group_name = azurerm_resource_group.this.name
  location            = azurerm_resource_group.this.location
  tags                = local.tags
}
