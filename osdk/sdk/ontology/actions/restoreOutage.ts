import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace restoreOutage {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    affectedCustomers: {
      displayName: 'AffectedCustomers';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    causeCode: {
      displayName: 'CauseCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    outageEndTime: {
      displayName: 'OutageEndTime';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    outageStartTime: {
      displayName: 'OutageStartTime';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    restorationReported: {
      displayName: 'RestorationReported';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Mark an ongoing outage as restored and record the restoration timestamp.
   */
  export interface Params {
    readonly affectedCustomers: ActionParam.PrimitiveType<'integer'>;

    readonly causeCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly outageEndTime: ActionParam.PrimitiveType<'timestamp'>;

    readonly outageStartTime: ActionParam.PrimitiveType<'timestamp'>;

    readonly restorationReported?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark an ongoing outage as restored and record the restoration timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: restoreOutage.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<restoreOutage.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark an ongoing outage as restored and record the restoration timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} affectedCustomers
 * @param {ActionParam.PrimitiveType<"string">} [causeCode]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} outageEndTime
 * @param {ActionParam.PrimitiveType<"timestamp">} outageStartTime
 * @param {ActionParam.PrimitiveType<"boolean">} [restorationReported]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface restoreOutage extends ActionDefinition<restoreOutage.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'restoreOutage';
    description: 'Mark an ongoing outage as restored and record the restoration timestamp.';
    displayName: 'Restore Outage';
    modifiedEntities: {
      OutageEvent: {
        created: true;
        modified: false;
      };
    };
    parameters: restoreOutage.ParamsDefinition;
    rid: 'ri.action.restore-outage';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'restore-outage';

    signatures: restoreOutage.Signatures;
  };
  apiName: 'restoreOutage';
  type: 'action';
  unsanitizedApiName: 'restore-outage';
  osdkMetadata: typeof $osdkMetadata;
}

export const restoreOutage: restoreOutage = {
  apiName: 'restoreOutage',
  type: 'action',
  unsanitizedApiName: 'restore-outage',
  osdkMetadata: $osdkMetadata,
};
