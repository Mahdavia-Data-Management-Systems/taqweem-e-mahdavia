# Infrastructure

Terraform for the Taqweem Azure footprint. The layout follows `ishqnama-web`: one folder per
environment under `environments/`, each with its own Terraform Cloud workspace. Today there is one
environment, `prod`. It creates:

| Resource                        | Name               | Notes                                              |
| ------------------------------- | ------------------ | -------------------------------------------------- |
| Resource group                  | `rg-taqweem-prod`  | In `centralindia`                                  |
| Static Web App (Free)           | `swa-taqweem-prod` | Hosts the website in `web/`; in `eastasia`, because Static Web Apps is offered in few regions |
| Key Vault                       | `kv-taqweem-prod`  | Holds the secret `swa-deployment-token`            |

Terraform creates the Static Web App but does not upload the site: `web-deploy.yml` builds `web/`
and uploads it, using the deployment token it reads from the Key Vault. The Key Vault's access
policy is granted to whichever identity ran the apply, so the apply and the website deploy must use
the same service principal (in CI both use `sp-mdms-github`).

Shared modules are in `modules/azure/<name>/` (`swa`, `keyvault`), copied from `ishqnama-web`.

## Workflows

| Workflow          | Trigger                          | What it does                                                    |
| ----------------- | -------------------------------- | --------------------------------------------------------------- |
| `iac.yml`         | Pull requests and `main`, when `iac/` changes | Format check and `terraform validate`. Reads no secrets. |
| `prod-release.yml` | By hand (Actions tab)           | Applies `environments/prod` by calling `iac-deploy.yml`, then deploys the website by calling `web-deploy.yml`. |
| `iac-deploy.yml`  | Called by other workflows        | Init, validate, plan and apply for one environment.             |
| `web-deploy.yml`  | Called by other workflows        | Builds `web/` and uploads it to the Static Web App.             |

The apply runs with `-auto-approve`. What stops an unintended change from reaching Azure is the
protection on the GitHub environment (see step 3).

## One-time setup

None of this is in Terraform. It has to be done once before the first run of `prod-release.yml`.

### 1. Azure subscription

Pick the subscription for prod and note its ID and the ID of the tenant that owns it.

The Key Vault and the Static Web App need the resource providers `Microsoft.KeyVault` and
`Microsoft.Web`. The azurerm provider registers missing ones itself at the start of a run, which
can add several minutes to the first apply on a fresh subscription; to do it ahead of time:

```bash
az provider register --namespace Microsoft.KeyVault --wait
az provider register --namespace Microsoft.Web --wait
```

### 2. Service principal for GitHub Actions

The workflow signs in to Azure with OIDC (no client secret) as the app registration
**`sp-mdms-github`**, the same one `ishqnama-web` uses.

1. **Federated credential**: on `sp-mdms-github`, Certificates & secrets, Federated credentials,
   Add credential, scenario *GitHub Actions deploying Azure resources*:
   - Organization: `Mahdavia-Data-Management-Systems`
   - Repository: `taqweem-e-mahdavia`
   - Entity type: **Environment**, name `prod`
   - The resulting subject is
     `repo:Mahdavia-Data-Management-Systems/taqweem-e-mahdavia:environment:prod`.
2. **Role assignment**: `sp-mdms-github` needs **Contributor** on the subscription. If prod uses
   the same subscription as `ishqnama-web` prod, it already has it. Otherwise:

   ```bash
   SP_OBJECT_ID=$(az ad sp list --display-name sp-mdms-github --query "[0].id" -o tsv)
   az role assignment create \
     --assignee-object-id "$SP_OBJECT_ID" \
     --assignee-principal-type ServicePrincipal \
     --role Contributor \
     --scope /subscriptions/<subscription-id>
   ```

### 3. GitHub environment

Set these in the repository settings. The client and tenant IDs are the same for every
environment, so they are repository variables (Settings, Secrets and variables, Actions); the
other two belong to the `prod` environment (Settings, Environments). All four already exist with a
single space as a placeholder value; the deploy refuses to run until they are filled in.

| Where              | Kind     | Name                    | Value                                       |
| ------------------ | -------- | ----------------------- | ------------------------------------------- |
| Repository         | Variable | `AZURE_CLIENT_ID`       | Application (client) ID of `sp-mdms-github` |
| Repository         | Variable | `AZURE_TENANT_ID`       | Tenant ID of the subscription               |
| `prod` environment | Variable | `AZURE_SUBSCRIPTION_ID` | Subscription ID from step 1                 |
| `prod` environment | Secret   | `TF_API_TOKEN`          | Terraform Cloud token (see step 4)          |

An environment variable with the same name overrides a repository variable, so do not re-create
`AZURE_CLIENT_ID` or `AZURE_TENANT_ID` on the environment.

The `prod` environment currently has no protection rules. `ishqnama-web` restricts its
environments to deployments from `main` and requires a reviewer on `prod`; the same is worth doing
here, because the federated credential is tied to the environment, so restricting the environment
to `main` means no other branch can get an Azure token.

### 4. Terraform Cloud

State is kept in the `MDMS` organization on Terraform Cloud. The GitHub runner runs Terraform
itself; Terraform Cloud only stores the state.

1. Create the workspace `taqweem-e-mahdavia-prod` (the name in `environments/prod/versions.tf`)
   as a **CLI-driven** workspace and set its **execution mode to Local**. If the workspace does
   not exist, `terraform init` creates it with the organization's default execution mode; with
   remote execution the Azure sign-in and `TF_VAR_*` values from GitHub never reach the run.
2. The token stored as `TF_API_TOKEN` must be able to write state in that workspace.

### 5. First deployment

Run **Prod release** from the Actions tab. When it finishes, the site is at the address in the
`swa_default_hostname` output. The apply also prints `key_vault_name`, `resource_group_name` and
`resource_group_id`.

## Working locally

```bash
cd iac/environments/prod
terraform fmt -check -recursive ../..
terraform init -backend=false   # no Terraform Cloud token needed
terraform validate
```

A real `plan` needs `terraform login` (or `TF_TOKEN_app_terraform_io`), `az login`, and the
subscription ID, for example in a `local.auto.tfvars` file (every `*.tfvars` is gitignored).

`.terraform.lock.hcl` is committed and holds provider checksums for Linux (CI) and Windows. After
changing a provider version, refresh it with:

```bash
terraform providers lock -platform=linux_amd64 -platform=windows_amd64
```

## Troubleshooting

**`AADSTS70021: No matching federated identity record found`** — the federated credential subject
does not match. It must name the GitHub environment (`...:environment:prod`), not a branch.

**`AuthorizationFailed`** during plan — `sp-mdms-github` has no role on the subscription.
Complete the role assignment in step 2 and re-run after a couple of minutes.

**Plan or apply shows "Preparing the remote plan"** — the Terraform Cloud workspace is in remote
execution mode. Switch it to Local (step 4).
