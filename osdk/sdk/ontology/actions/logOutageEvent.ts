import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logOutageEvent {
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
   * Record a new outage event with cause classification and affected feeder linkage.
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
     * Record a new outage event with cause classification and affected feeder linkage.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logOutageEvent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logOutageEvent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a new outage event with cause classification and affected feeder linkage.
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
export interface logOutageEvent extends ActionDefinition<logOutageEvent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logOutageEvent';
    description: 'Record a new outage event with cause classification and affected feeder linkage.';
    displayName: 'Log Outage Event';
    modifiedEntities: {
      OutageEvent: {
        created: true;
        modified: false;
      };
    };
    parameters: logOutageEvent.ParamsDefinition;
    rid: 'ri.action.log-outage-event';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-outage-event';

    signatures: logOutageEvent.Signatures;
  };
  apiName: 'logOutageEvent';
  type: 'action';
  unsanitizedApiName: 'log-outage-event';
  osdkMetadata: typeof $osdkMetadata;
}

export const logOutageEvent: logOutageEvent = {
  apiName: 'logOutageEvent',
  type: 'action',
  unsanitizedApiName: 'log-outage-event',
  osdkMetadata: $osdkMetadata,
};
