import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-1111 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objLegislatorOffice = defineObject({
  apiName: "LegislatorOffice",
  displayName: "Legislator Office",
  pluralDisplayName: "Legislator Offices",
  description: "Represents the administrative office of a legislator, serving as the governance boundary for all staff-support activities.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    officeName: str(),
    jurisdictionCode: str(),
    isActive: bool(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBriefingDocument = defineObject({
  apiName: "BriefingDocument",
  displayName: "Briefing Document",
  pluralDisplayName: "Briefing Documents",
  description: "A staff-prepared briefing artifact supporting legislative office administrative workflows; carries no binding legislative authority.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    title: str(),
    contentSummary: str(),
    reviewStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConstituentCorrespondence = defineObject({
  apiName: "ConstituentCorrespondence",
  displayName: "Constituent Correspondence",
  pluralDisplayName: "Constituent Correspondences",
  description: "Tracks correspondence between the legislative office and constituents; requires human verification before any disclosure.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    subjectLine: str(),
    responseStatus: str(),
    verificationRequired: bool(),
    sentAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBillSummary = defineObject({
  apiName: "BillSummary",
  displayName: "Bill Summary",
  pluralDisplayName: "Bill Summarys",
  description: "A staff-generated summary of a legislative bill for office review; explicitly non-binding and proposal-only.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    billIdentifier: str(),
    summaryText: str(),
    isProposalOnly: bool(),
    generatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorPolicy = defineObject({
  apiName: "GovernorPolicy",
  displayName: "Governor Policy",
  pluralDisplayName: "Governor Policys",
  description: "Defines the governor-gated constraints and permissions governing the legislative office support actor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyName: str(),
    excludedActions: str(),
    enforcementLevel: int(),
    effectiveFrom: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "Immutable audit record of every actor action within the legislative office support workflow.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionType: str(),
    actorIdentity: str(),
    occurredAt: ts(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOfficeBriefings = defineLink({
  apiName: "officeBriefings",
  one: {
    object: objLegislatorOffice,
    metadata: {
      apiName: "briefingDocuments",
      displayName: "briefingDocuments",
      pluralDisplayName: "briefingDocuments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBriefingDocument,
    metadata: {
      apiName: "governingOffice",
      displayName: "governingOffice",
      pluralDisplayName: "governingOffice",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOfficeCorrespondence = defineLink({
  apiName: "officeCorrespondence",
  one: {
    object: objLegislatorOffice,
    metadata: {
      apiName: "correspondenceRecords",
      displayName: "correspondenceRecords",
      pluralDisplayName: "correspondenceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConstituentCorrespondence,
    metadata: {
      apiName: "governingOffice",
      displayName: "governingOffice",
      pluralDisplayName: "governingOffice",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOfficeBillSummaries = defineLink({
  apiName: "officeBillSummaries",
  one: {
    object: objLegislatorOffice,
    metadata: {
      apiName: "billSummaries",
      displayName: "billSummaries",
      pluralDisplayName: "billSummaries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBillSummary,
    metadata: {
      apiName: "governingOffice",
      displayName: "governingOffice",
      pluralDisplayName: "governingOffice",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPolicyGovernsOffice = defineLink({
  apiName: "policyGovernsOffice",
  one: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "governedOffices",
      displayName: "governedOffices",
      pluralDisplayName: "governedOffices",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLegislatorOffice,
    metadata: {
      apiName: "governingPolicy",
      displayName: "governingPolicy",
      pluralDisplayName: "governingPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditTrailEntries = defineLink({
  apiName: "auditTrailEntries",
  one: {
    object: objLegislatorOffice,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "sourceOffice",
      displayName: "sourceOffice",
      pluralDisplayName: "sourceOffice",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionPrepareBriefingDraft = defineCreateObjectAction({
  objectType: objBriefingDocument,
  apiName: "prepare-briefing-draft",
  displayName: "Prepare Briefing Draft",
  description: "Generates a staff-support briefing draft for office review; sets reviewStatus to pending-review and records an audit entry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    title: reqStr(),
    contentSummary: reqStr(),
    reviewStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitCorrespondenceResponse = defineCreateObjectAction({
  objectType: objConstituentCorrespondence,
  apiName: "submit-correspondence-response",
  displayName: "Submit Correspondence Response",
  description: "Submits a drafted response to constituent correspondence; requires verificationRequired to be resolved and human approval before sending.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    subjectLine: reqStr(),
    responseStatus: reqStr(),
    verificationRequired: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateBillSummary = defineCreateObjectAction({
  objectType: objBillSummary,
  apiName: "generate-bill-summary",
  displayName: "Generate Bill Summary",
  description: "Produces a non-binding bill summary marked as proposal-only; explicitly excludes any voting or sponsorship authority.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    billIdentifier: reqStr(),
    summaryText: reqStr(),
    isProposalOnly: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernorPolicy = defineCreateObjectAction({
  objectType: objGovernorPolicy,
  apiName: "approve-governor-policy",
  displayName: "Approve Governor Policy",
  description: "Activates a governor policy for enforcement; requires explicit human review and sets effectiveFrom timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyName: reqStr(),
    excludedActions: reqStr(),
    enforcementLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "record-audit-entry",
  displayName: "Record Audit Entry",
  description: "Appends an immutable audit ledger entry capturing the actor identity, action type, and timestamp of any workflow event.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionType: reqStr(),
    actorIdentity: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
