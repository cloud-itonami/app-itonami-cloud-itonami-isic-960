export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-960" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-960-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.personalcaresaloncoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic960" as const;
export const ONTOLOGY_DISPLAY_NAME = "Personal-Care Salon Service Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for administrative coordination of personal-care salon operations including appointment scheduling, supply logistics, staff shift proposals, and safety escalation." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/personal-care-salon-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ServiceAppointment": "entityId",
  "SupplyRequest": "entityId",
  "StaffShiftProposal": "entityId",
  "SafetyConcern": "entityId",
  "CoordinationPhase": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "schedule-service-appointment": {
    "objectType": "ServiceAppointment",
    "primaryKey": "entityId"
  },
  "coordinate-supply-request": {
    "objectType": "SupplyRequest",
    "primaryKey": "entityId"
  },
  "propose-staff-shift": {
    "objectType": "StaffShiftProposal",
    "primaryKey": "entityId"
  },
  "flag-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "entityId"
  },
  "advance-coordination-phase": {
    "objectType": "CoordinationPhase",
    "primaryKey": "entityId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
