# The website (web/, a Next.js static export). Terraform creates the Static Web App; the files are
# uploaded by .github/workflows/web-deploy.yml, which reads the deployment token from Key Vault.
module "swa" {
  source = "../../modules/azure/swa"

  name                = "swa-taqweem-prod"
  resource_group_name = azurerm_resource_group.this.name
  location            = var.swa_location
  tags                = local.tags
}

resource "azurerm_key_vault_secret" "swa_deployment_token" {
  name         = "swa-deployment-token"
  value        = module.swa.api_key
  key_vault_id = module.keyvault.id
}
