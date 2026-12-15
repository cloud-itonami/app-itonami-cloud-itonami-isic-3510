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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-3510 under ADR-2608130100 and ADR-0093.",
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

export const objSubstation = defineObject({
  apiName: "Substation",
  displayName: "Substation",
  pluralDisplayName: "Substations",
  description: "A physical substation node in the transmission and distribution grid that transforms voltage and routes power to downstream feeders.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    substationCode: str(),
    voltageLevelKv: int(),
    capacityMva: dbl(),
    commissionDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDistributionFeeder = defineObject({
  apiName: "DistributionFeeder",
  displayName: "Distribution Feeder",
  pluralDisplayName: "Distribution Feeders",
  description: "A medium-voltage distribution line branching from a substation that delivers power to multiple customer service points.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    feederCode: str(),
    parentSubstationId: str(),
    lengthKm: dbl(),
    maxLoadKw: dbl(),
    lastInspectionDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCustomerMeter = defineObject({
  apiName: "CustomerMeter",
  displayName: "Customer Meter",
  pluralDisplayName: "Customer Meters",
  description: "A metering device installed at a customer service point that records energy consumption for billing and load management.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    meterSerial: str(),
    meterType: str(),
    installationDate: ts(),
    isSmartMeter: bool(),
    currentReadingKwh: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objServiceConnection = defineObject({
  apiName: "ServiceConnection",
  displayName: "Service Connection",
  pluralDisplayName: "Service Connections",
  description: "A contractual and physical service link between a distribution feeder and a customer meter, governing supply and disconnection.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    connectionStatus: str(),
    provisionDate: ts(),
    disconnectionDate: ts(),
    identityVerified: bool(),
    tariffCode: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOutageEvent = defineObject({
  apiName: "OutageEvent",
  displayName: "Outage Event",
  pluralDisplayName: "Outage Events",
  description: "A logged interruption in power delivery affecting one or more distribution feeders or substations, tracked from detection through restoration.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    outageStartTime: ts(),
    outageEndTime: ts(),
    affectedCustomers: int(),
    causeCode: str(),
    restorationReported: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGridOperator = defineObject({
  apiName: "GridOperator",
  displayName: "Grid Operator",
  pluralDisplayName: "Grid Operators",
  description: "A licensed operator or crew responsible for monitoring, maintaining, and restoring grid transmission and distribution assets.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorName: str(),
    licenseNumber: str(),
    assignedRegion: str(),
    certificationLevel: str(),
    lastActiveDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkFeederOriginatesFromSubstation = defineLink({
  apiName: "feederOriginatesFromSubstation",
  one: {
    object: objDistributionFeeder,
    metadata: {
      apiName: "feederRecords",
      displayName: "feederRecords",
      pluralDisplayName: "feederRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSubstation,
    metadata: {
      apiName: "originatingSubstation",
      displayName: "originatingSubstation",
      pluralDisplayName: "originatingSubstation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkServiceConnectionServesMeter = defineLink({
  apiName: "serviceConnectionServesMeter",
  one: {
    object: objServiceConnection,
    metadata: {
      apiName: "meterRecords",
      displayName: "meterRecords",
      pluralDisplayName: "meterRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCustomerMeter,
    metadata: {
      apiName: "servingConnection",
      displayName: "servingConnection",
      pluralDisplayName: "servingConnection",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOutageAffectsFeeder = defineLink({
  apiName: "outageAffectsFeeder",
  one: {
    object: objOutageEvent,
    metadata: {
      apiName: "feederRecords",
      displayName: "feederRecords",
      pluralDisplayName: "feederRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDistributionFeeder,
    metadata: {
      apiName: "affectingOutage",
      displayName: "affectingOutage",
      pluralDisplayName: "affectingOutage",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorManagesSubstation = defineLink({
  apiName: "operatorManagesSubstation",
  one: {
    object: objGridOperator,
    metadata: {
      apiName: "substationRecords",
      displayName: "substationRecords",
      pluralDisplayName: "substationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSubstation,
    metadata: {
      apiName: "managingOperator",
      displayName: "managingOperator",
      pluralDisplayName: "managingOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkServiceConnectionOnFeeder = defineLink({
  apiName: "serviceConnectionOnFeeder",
  one: {
    object: objServiceConnection,
    metadata: {
      apiName: "feederRecords",
      displayName: "feederRecords",
      pluralDisplayName: "feederRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDistributionFeeder,
    metadata: {
      apiName: "onFeederConnection",
      displayName: "onFeederConnection",
      pluralDisplayName: "onFeederConnection",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionProvisionNewService = defineCreateObjectAction({
  objectType: objServiceConnection,
  apiName: "provision-new-service",
  displayName: "Provision New Service",
  description: "Create and energize a new service connection after identity verification and tariff assignment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    connectionStatus: reqStr(),
    provisionDate: reqTs(),
    disconnectionDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogOutageEvent = defineCreateObjectAction({
  objectType: objOutageEvent,
  apiName: "log-outage-event",
  displayName: "Log Outage Event",
  description: "Record a new outage event with cause classification and affected feeder linkage.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    outageStartTime: reqTs(),
    outageEndTime: reqTs(),
    affectedCustomers: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRestoreOutage = defineCreateObjectAction({
  objectType: objOutageEvent,
  apiName: "restore-outage",
  displayName: "Restore Outage",
  description: "Mark an ongoing outage as restored and record the restoration timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    outageStartTime: reqTs(),
    outageEndTime: reqTs(),
    affectedCustomers: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyServiceIdentity = defineCreateObjectAction({
  objectType: objServiceConnection,
  apiName: "verify-service-identity",
  displayName: "Verify Service Identity",
  description: "Confirm that the applicant identity meets regulatory verification requirements for service provisioning.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    connectionStatus: reqStr(),
    provisionDate: reqTs(),
    disconnectionDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDisconnectService = defineCreateObjectAction({
  objectType: objServiceConnection,
  apiName: "disconnect-service",
  displayName: "Disconnect Service",
  description: "De-energize and suspend a service connection per disconnection protocol.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    connectionStatus: reqStr(),
    provisionDate: reqTs(),
    disconnectionDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
