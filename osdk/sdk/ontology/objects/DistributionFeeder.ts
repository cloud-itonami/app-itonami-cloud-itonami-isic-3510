import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { Substation } from './Substation.js';
import type { OutageEvent } from './OutageEvent.js';
import type { ServiceConnection } from './ServiceConnection.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace DistributionFeeder {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'feederCode'
    | 'governanceStatus'
    | 'lastInspectionDate'
    | 'lengthKm'
    | 'maxLoadKw'
    | 'parentSubstationId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly affectingOutage: $SingleLinkAccessor<OutageEvent>;
    readonly feederRecords: Substation.ObjectSet;
    readonly onFeederConnection: $SingleLinkAccessor<ServiceConnection>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FeederCode'
     */
    readonly feederCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastInspectionDate'
     */
    readonly lastInspectionDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LengthKm'
     */
    readonly lengthKm: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaxLoadKw'
     */
    readonly maxLoadKw: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ParentSubstationId'
     */
    readonly parentSubstationId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<DistributionFeeder, DistributionFeeder.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DistributionFeeder.Props = keyof DistributionFeeder.Props,
  > = $Osdk.Instance<DistributionFeeder, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DistributionFeeder.Props = keyof DistributionFeeder.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DistributionFeeder extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DistributionFeeder';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DistributionFeeder.ObjectSet;
    props: DistributionFeeder.Props;
    linksType: DistributionFeeder.Links;
    strictProps: DistributionFeeder.StrictProps;
    requiredProps: 'entityId';
    apiName: 'DistributionFeeder';
    description: 'A medium-voltage distribution line branching from a substation that delivers power to multiple customer service points.';
    displayName: 'Distribution Feeder';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      affectingOutage: $ObjectMetadata.Link<OutageEvent, false>;
      feederRecords: $ObjectMetadata.Link<Substation, true>;
      onFeederConnection: $ObjectMetadata.Link<ServiceConnection, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FeederCode'
       */
      feederCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastInspectionDate'
       */
      lastInspectionDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LengthKm'
       */
      lengthKm: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaxLoadKw'
       */
      maxLoadKw: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ParentSubstationId'
       */
      parentSubstationId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.DistributionFeeder';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const DistributionFeeder = {
  type: 'object',
  apiName: 'DistributionFeeder',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DistributionFeeder',
  },
} satisfies DistributionFeeder & { internalDoNotUseMetadata: { rid: string } } as DistributionFeeder;
