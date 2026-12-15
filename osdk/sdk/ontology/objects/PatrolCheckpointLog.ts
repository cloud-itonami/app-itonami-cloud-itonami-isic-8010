import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SecurityZone } from './SecurityZone.js';
import type { IncidentConcernFlag } from './IncidentConcernFlag.js';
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

export namespace PatrolCheckpointLog {
  export type PropertyKeys =
    | 'anomalyFlagged'
    | 'checkpointId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'flagId'
    | 'governanceStatus'
    | 'guardId'
    | 'logId'
    | 'observationNotes'
    | 'patrolTimestamp'
    | 'updatedAt'
    | 'validationDigest'
    | 'zoneCode';

  export interface Links {
    readonly concernFlags: $SingleLinkAccessor<IncidentConcernFlag>;
    readonly zone: SecurityZone.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AnomalyFlagged'
     */
    readonly anomalyFlagged: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CheckpointId'
     */
    readonly checkpointId: $PropType['string'] | undefined;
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
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FlagId'
     */
    readonly flagId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GuardId'
     */
    readonly guardId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LogId'
     */
    readonly logId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ObservationNotes'
     */
    readonly observationNotes: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PatrolTimestamp'
     */
    readonly patrolTimestamp: $PropType['timestamp'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'ZoneCode'
     */
    readonly zoneCode: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<PatrolCheckpointLog, PatrolCheckpointLog.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PatrolCheckpointLog.Props = keyof PatrolCheckpointLog.Props,
  > = $Osdk.Instance<PatrolCheckpointLog, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PatrolCheckpointLog.Props = keyof PatrolCheckpointLog.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PatrolCheckpointLog extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PatrolCheckpointLog';
  primaryKeyApiName: 'logId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PatrolCheckpointLog.ObjectSet;
    props: PatrolCheckpointLog.Props;
    linksType: PatrolCheckpointLog.Links;
    strictProps: PatrolCheckpointLog.StrictProps;
    requiredProps: 'logId';
    apiName: 'PatrolCheckpointLog';
    description: 'A data-logging record of a patrol checkpoint visit, capturing time, location, and observations.';
    displayName: 'Patrol Checkpoint Log';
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
      concernFlags: $ObjectMetadata.Link<IncidentConcernFlag, false>;
      zone: $ObjectMetadata.Link<SecurityZone, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'logId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AnomalyFlagged'
       */
      anomalyFlagged: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CheckpointId'
       */
      checkpointId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FlagId'
       */
      flagId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GuardId'
       */
      guardId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LogId'
       */
      logId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ObservationNotes'
       */
      observationNotes: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PatrolTimestamp'
       */
      patrolTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'ZoneCode'
       */
      zoneCode: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.PatrolCheckpointLog';
    status: 'ACTIVE';
    titleProperty: 'logId';
    type: 'object';
    visibility: undefined;
  };
}

export const PatrolCheckpointLog = {
  type: 'object',
  apiName: 'PatrolCheckpointLog',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'logId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PatrolCheckpointLog',
  },
} satisfies PatrolCheckpointLog & { internalDoNotUseMetadata: { rid: string } } as PatrolCheckpointLog;
