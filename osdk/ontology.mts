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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-8010 under ADR-2608130100 and ADR-0093.",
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

export const objGuardShiftSchedule = defineObject({
  apiName: "GuardShiftSchedule",
  displayName: "Guard Shift Schedule",
  pluralDisplayName: "Guard Shift Schedules",
  description: "A proposed back-office scheduling record for guard shifts, drafted by the operator and never auto-dispatched.",
  primaryKeyPropertyApiName: "scheduleId",
  titlePropertyApiName: "scheduleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    scheduleId: str(),
    shiftDate: ts(),
    shiftStart: ts(),
    shiftEnd: ts(),
    assignedGuardId: str(),
    patrolZone: str(),
    status: str(),
    supplyId: str(),
    operatorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPatrolCheckpointLog = defineObject({
  apiName: "PatrolCheckpointLog",
  displayName: "Patrol Checkpoint Log",
  pluralDisplayName: "Patrol Checkpoint Logs",
  description: "A data-logging record of a patrol checkpoint visit, capturing time, location, and observations.",
  primaryKeyPropertyApiName: "logId",
  titlePropertyApiName: "logId",
  implementsInterfaces: interfaceMapping,
  properties: {
    logId: str(),
    checkpointId: str(),
    patrolTimestamp: ts(),
    guardId: str(),
    observationNotes: str(),
    anomalyFlagged: bool(),
    zoneCode: str(),
    flagId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIncidentConcernFlag = defineObject({
  apiName: "IncidentConcernFlag",
  displayName: "Incident Concern Flag",
  pluralDisplayName: "Incident Concern Flags",
  description: "A flag raised by the operator to escalate a potential incident concern to a human reviewer; never auto-resolved.",
  primaryKeyPropertyApiName: "flagId",
  titlePropertyApiName: "flagId",
  implementsInterfaces: interfaceMapping,
  properties: {
    flagId: str(),
    severityLevel: int(),
    description: str(),
    reportedBy: str(),
    escalatedTo: str(),
    flaggedAt: ts(),
    resolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEquipmentSupplyRecord = defineObject({
  apiName: "EquipmentSupplyRecord",
  displayName: "Equipment Supply Record",
  pluralDisplayName: "Equipment Supply Records",
  description: "A coordination record for equipment and uniform supply allocation to guards.",
  primaryKeyPropertyApiName: "supplyId",
  titlePropertyApiName: "supplyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    supplyId: str(),
    equipmentType: str(),
    quantity: int(),
    allocatedGuardId: str(),
    allocationDate: ts(),
    returnDate: ts(),
    inService: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSecurityZone = defineObject({
  apiName: "SecurityZone",
  displayName: "Security Zone",
  pluralDisplayName: "Security Zones",
  description: "A defined geographic or logical zone within the community private security operation area.",
  primaryKeyPropertyApiName: "zoneId",
  titlePropertyApiName: "zoneId",
  implementsInterfaces: interfaceMapping,
  properties: {
    zoneId: str(),
    zoneName: str(),
    zoneCode: str(),
    areaSize: dbl(),
    riskLevel: int(),
    active: bool(),
    scheduleId: str(),
    logId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorIdentity = defineObject({
  apiName: "OperatorIdentity",
  displayName: "Operator Identity",
  pluralDisplayName: "Operator Identitys",
  description: "A verified identity record for the qualified human operator who runs the security coordination layer.",
  primaryKeyPropertyApiName: "operatorId",
  titlePropertyApiName: "operatorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operatorId: str(),
    displayName: str(),
    licenseNumber: str(),
    registeredAt: ts(),
    active: bool(),
    lastLogin: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkGuardShiftAssignedToZone = defineLink({
  apiName: "guardShiftAssignedToZone",
  one: {
    object: objGuardShiftSchedule,
    metadata: {
      apiName: "zone",
      displayName: "zone",
      pluralDisplayName: "zone",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSecurityZone,
    metadata: {
      apiName: "shiftSchedules",
      displayName: "shiftSchedules",
      pluralDisplayName: "shiftSchedules",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "scheduleId",
});

export const linkPatrolLogInZone = defineLink({
  apiName: "patrolLogInZone",
  one: {
    object: objPatrolCheckpointLog,
    metadata: {
      apiName: "zone",
      displayName: "zone",
      pluralDisplayName: "zone",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSecurityZone,
    metadata: {
      apiName: "checkpointLogs",
      displayName: "checkpointLogs",
      pluralDisplayName: "checkpointLogs",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "logId",
});

export const linkIncidentFlagLinkedToPatrolLog = defineLink({
  apiName: "incidentFlagLinkedToPatrolLog",
  one: {
    object: objIncidentConcernFlag,
    metadata: {
      apiName: "sourcePatrolLog",
      displayName: "sourcePatrolLog",
      pluralDisplayName: "sourcePatrolLog",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPatrolCheckpointLog,
    metadata: {
      apiName: "concernFlags",
      displayName: "concernFlags",
      pluralDisplayName: "concernFlags",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "flagId",
});

export const linkEquipmentAllocatedToGuardShift = defineLink({
  apiName: "equipmentAllocatedToGuardShift",
  one: {
    object: objEquipmentSupplyRecord,
    metadata: {
      apiName: "shiftSchedule",
      displayName: "shiftSchedule",
      pluralDisplayName: "shiftSchedule",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGuardShiftSchedule,
    metadata: {
      apiName: "supplyRecords",
      displayName: "supplyRecords",
      pluralDisplayName: "supplyRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "supplyId",
});

export const linkOperatorOwnsOperation = defineLink({
  apiName: "operatorOwnsOperation",
  one: {
    object: objOperatorIdentity,
    metadata: {
      apiName: "operator",
      displayName: "operator",
      pluralDisplayName: "operator",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGuardShiftSchedule,
    metadata: {
      apiName: "managedSchedules",
      displayName: "managedSchedules",
      pluralDisplayName: "managedSchedules",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operatorId",
});

export const actionDraftShiftSchedule = defineCreateObjectAction({
  objectType: objGuardShiftSchedule,
  apiName: "draft-shift-schedule",
  displayName: "Draft Shift Schedule",
  description: "Creates a new draft guard shift schedule record for operator review. Does not dispatch or assign any guard.",
  status: "active",
  parameterConfiguration: {
    scheduleId: reqStr(),
    shiftDate: reqTs(),
    shiftStart: reqTs(),
    shiftEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogPatrolCheckpoint = defineCreateObjectAction({
  objectType: objPatrolCheckpointLog,
  apiName: "log-patrol-checkpoint",
  displayName: "Log Patrol Checkpoint",
  description: "Records a patrol checkpoint visit with timestamp, observations, and anomaly flagging.",
  status: "active",
  parameterConfiguration: {
    logId: reqStr(),
    checkpointId: reqStr(),
    patrolTimestamp: reqTs(),
    guardId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRaiseIncidentConcern = defineCreateObjectAction({
  objectType: objIncidentConcernFlag,
  apiName: "raise-incident-concern",
  displayName: "Raise Incident Concern",
  description: "Flags a potential incident concern and escalates it to a designated human reviewer. No automated resolution.",
  status: "active",
  parameterConfiguration: {
    flagId: reqStr(),
    severityLevel: reqInt(),
    description: reqStr(),
    reportedBy: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAllocateEquipment = defineCreateObjectAction({
  objectType: objEquipmentSupplyRecord,
  apiName: "allocate-equipment",
  displayName: "Allocate Equipment",
  description: "Creates an equipment or uniform supply allocation record linking equipment to a guard shift.",
  status: "active",
  parameterConfiguration: {
    supplyId: reqStr(),
    equipmentType: reqStr(),
    quantity: reqInt(),
    allocatedGuardId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterSecurityZone = defineCreateObjectAction({
  objectType: objSecurityZone,
  apiName: "register-security-zone",
  displayName: "Register Security Zone",
  description: "Registers a new geographic or logical security zone with risk assessment and activation status.",
  status: "active",
  parameterConfiguration: {
    zoneId: reqStr(),
    zoneName: reqStr(),
    zoneCode: reqStr(),
    areaSize: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyOperatorIdentity = defineCreateObjectAction({
  objectType: objOperatorIdentity,
  apiName: "verify-operator-identity",
  displayName: "Verify Operator Identity",
  description: "Verifies and activates a qualified operator identity record for the security coordination layer.",
  status: "active",
  parameterConfiguration: {
    operatorId: reqStr(),
    displayName: reqStr(),
    licenseNumber: reqStr(),
    registeredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
