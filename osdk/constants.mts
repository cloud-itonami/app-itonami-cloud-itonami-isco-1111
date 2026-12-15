export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-1111" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-111-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.legislativeofficesupport" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco1111" as const;
export const ONTOLOGY_DISPLAY_NAME = "Legislative Office Support Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governor-gated ontology for a legislator's office administrative workflow covering briefing preparation, constituent correspondence, and bill summarization under explicit exclusion of binding legislat" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/legislative-office-support-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "LegislatorOffice": "entityId",
  "BriefingDocument": "entityId",
  "ConstituentCorrespondence": "entityId",
  "BillSummary": "entityId",
  "GovernorPolicy": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "prepare-briefing-draft": {
    "objectType": "BriefingDocument",
    "primaryKey": "entityId"
  },
  "submit-correspondence-response": {
    "objectType": "ConstituentCorrespondence",
    "primaryKey": "entityId"
  },
  "generate-bill-summary": {
    "objectType": "BillSummary",
    "primaryKey": "entityId"
  },
  "approve-governor-policy": {
    "objectType": "GovernorPolicy",
    "primaryKey": "entityId"
  },
  "record-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
