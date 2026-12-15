export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-3510" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-351-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.gridtransmissiondistribution" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic3510" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Grid Transmission & Distribution Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 3510 community grid transmission and distribution operations covering substations, feeders, meters, service provisioning, and outage management." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/grid-transmission-distribution-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Substation": "entityId",
  "DistributionFeeder": "entityId",
  "CustomerMeter": "entityId",
  "ServiceConnection": "entityId",
  "OutageEvent": "entityId",
  "GridOperator": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "provision-new-service": {
    "objectType": "ServiceConnection",
    "primaryKey": "entityId"
  },
  "log-outage-event": {
    "objectType": "OutageEvent",
    "primaryKey": "entityId"
  },
  "restore-outage": {
    "objectType": "OutageEvent",
    "primaryKey": "entityId"
  },
  "verify-service-identity": {
    "objectType": "ServiceConnection",
    "primaryKey": "entityId"
  },
  "disconnect-service": {
    "objectType": "ServiceConnection",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
