import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logPatrolCheckpoint {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    anomalyFlagged: {
      displayName: 'AnomalyFlagged';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    checkpointId: {
      displayName: 'CheckpointId';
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
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    flagId: {
      displayName: 'FlagId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    guardId: {
      displayName: 'GuardId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    logId: {
      displayName: 'LogId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    observationNotes: {
      displayName: 'ObservationNotes';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    patrolTimestamp: {
      displayName: 'PatrolTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    zoneCode: {
      displayName: 'ZoneCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Records a patrol checkpoint visit with timestamp, observations, and anomaly flagging.
   */
  export interface Params {
    readonly anomalyFlagged?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly checkpointId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flagId?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly guardId: ActionParam.PrimitiveType<'string'>;

    readonly logId: ActionParam.PrimitiveType<'string'>;

    readonly observationNotes?: ActionParam.PrimitiveType<'string'> | null;

    readonly patrolTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly zoneCode?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a patrol checkpoint visit with timestamp, observations, and anomaly flagging.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logPatrolCheckpoint.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logPatrolCheckpoint.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a patrol checkpoint visit with timestamp, observations, and anomaly flagging.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [anomalyFlagged]
 * @param {ActionParam.PrimitiveType<"string">} checkpointId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [flagId]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} guardId
 * @param {ActionParam.PrimitiveType<"string">} logId
 * @param {ActionParam.PrimitiveType<"string">} [observationNotes]
 * @param {ActionParam.PrimitiveType<"timestamp">} patrolTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [zoneCode]
 */
export interface logPatrolCheckpoint extends ActionDefinition<logPatrolCheckpoint.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logPatrolCheckpoint';
    description: 'Records a patrol checkpoint visit with timestamp, observations, and anomaly flagging.';
    displayName: 'Log Patrol Checkpoint';
    modifiedEntities: {
      PatrolCheckpointLog: {
        created: true;
        modified: false;
      };
    };
    parameters: logPatrolCheckpoint.ParamsDefinition;
    rid: 'ri.action.log-patrol-checkpoint';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-patrol-checkpoint';

    signatures: logPatrolCheckpoint.Signatures;
  };
  apiName: 'logPatrolCheckpoint';
  type: 'action';
  unsanitizedApiName: 'log-patrol-checkpoint';
  osdkMetadata: typeof $osdkMetadata;
}

export const logPatrolCheckpoint: logPatrolCheckpoint = {
  apiName: 'logPatrolCheckpoint',
  type: 'action',
  unsanitizedApiName: 'log-patrol-checkpoint',
  osdkMetadata: $osdkMetadata,
};
