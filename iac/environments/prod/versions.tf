terraform {
  required_version = ">= 1.5"

  cloud {
    organization = "MDMS"

    workspaces {
      name = "taqweem-e-mahdavia-prod"
    }
  }
}
