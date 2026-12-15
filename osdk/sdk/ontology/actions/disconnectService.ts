import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace disconnectService {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    connectionStatus: {
      displayName: 'ConnectionStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    disconnectionDate: {
      displayName: 'DisconnectionDate';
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
    identityVerified: {
      displayName: 'IdentityVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    provisionDate: {
      displayName: 'ProvisionDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    tariffCode: {
      displayName: 'TariffCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * De-energize and suspend a service connection per disconnection protocol.
   */
  export interface Params {
    readonly connectionStatus: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly disconnectionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly identityVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly provisionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly tariffCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * De-energize and suspend a service connection per disconnection protocol.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: disconnectService.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<disconnectService.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * De-energize and suspend a service connection per disconnection protocol.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} connectionStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} disconnectionDate
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [identityVerified]
 * @param {ActionParam.PrimitiveType<"timestamp">} provisionDate
 * @param {ActionParam.PrimitiveType<"string">} [tariffCode]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface disconnectService extends ActionDefinition<disconnectService.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'disconnectService';
    description: 'De-energize and suspend a service connection per disconnection protocol.';
    displayName: 'Disconnect Service';
    modifiedEntities: {
      ServiceConnection: {
        created: true;
        modified: false;
      };
    };
    parameters: disconnectService.ParamsDefinition;
    rid: 'ri.action.disconnect-service';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'disconnect-service';

    signatures: disconnectService.Signatures;
  };
  apiName: 'disconnectService';
  type: 'action';
  unsanitizedApiName: 'disconnect-service';
  osdkMetadata: typeof $osdkMetadata;
}

export const disconnectService: disconnectService = {
  apiName: 'disconnectService',
  type: 'action',
  unsanitizedApiName: 'disconnect-service',
  osdkMetadata: $osdkMetadata,
};
