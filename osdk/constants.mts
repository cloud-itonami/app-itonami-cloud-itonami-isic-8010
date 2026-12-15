export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-8010" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-801-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.communityprivatesecurityops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic8010" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Private Security Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 8010 — administrative coordination of private security activities including guard-shift scheduling, patrol logging, incident-concern flagging, and equipment coordination, stric" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/community-private-security-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "GuardShiftSchedule": "scheduleId",
  "PatrolCheckpointLog": "logId",
  "IncidentConcernFlag": "flagId",
  "EquipmentSupplyRecord": "supplyId",
  "SecurityZone": "zoneId",
  "OperatorIdentity": "operatorId"
} as const;
export const ACTION_BINDINGS = {
  "draft-shift-schedule": {
    "objectType": "GuardShiftSchedule",
    "primaryKey": "scheduleId"
  },
  "log-patrol-checkpoint": {
    "objectType": "PatrolCheckpointLog",
    "primaryKey": "logId"
  },
  "raise-incident-concern": {
    "objectType": "IncidentConcernFlag",
    "primaryKey": "flagId"
  },
  "allocate-equipment": {
    "objectType": "EquipmentSupplyRecord",
    "primaryKey": "supplyId"
  },
  "register-security-zone": {
    "objectType": "SecurityZone",
    "primaryKey": "zoneId"
  },
  "verify-operator-identity": {
    "objectType": "OperatorIdentity",
    "primaryKey": "operatorId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
