import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerSecurityZone {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    active: {
      displayName: 'Active';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    areaSize: {
      displayName: 'AreaSize';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    logId: {
      displayName: 'LogId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    riskLevel: {
      displayName: 'RiskLevel';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    scheduleId: {
      displayName: 'ScheduleId';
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
    zoneCode: {
      displayName: 'ZoneCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    zoneId: {
      displayName: 'ZoneId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    zoneName: {
      displayName: 'ZoneName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Registers a new geographic or logical security zone with risk assessment and activation status.
   */
  export interface Params {
    readonly active?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly areaSize: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly logId?: ActionParam.PrimitiveType<'string'> | null;

    readonly riskLevel?: ActionParam.PrimitiveType<'integer'> | null;

    readonly scheduleId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly zoneCode: ActionParam.PrimitiveType<'string'>;

    readonly zoneId: ActionParam.PrimitiveType<'string'>;

    readonly zoneName: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new geographic or logical security zone with risk assessment and activation status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerSecurityZone.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerSecurityZone.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new geographic or logical security zone with risk assessment and activation status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [active]
 * @param {ActionParam.PrimitiveType<"double">} areaSize
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [logId]
 * @param {ActionParam.PrimitiveType<"integer">} [riskLevel]
 * @param {ActionParam.PrimitiveType<"string">} [scheduleId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} zoneCode
 * @param {ActionParam.PrimitiveType<"string">} zoneId
 * @param {ActionParam.PrimitiveType<"string">} zoneName
 */
export interface registerSecurityZone extends ActionDefinition<registerSecurityZone.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerSecurityZone';
    description: 'Registers a new geographic or logical security zone with risk assessment and activation status.';
    displayName: 'Register Security Zone';
    modifiedEntities: {
      SecurityZone: {
        created: true;
        modified: false;
      };
    };
    parameters: registerSecurityZone.ParamsDefinition;
    rid: 'ri.action.register-security-zone';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-security-zone';

    signatures: registerSecurityZone.Signatures;
  };
  apiName: 'registerSecurityZone';
  type: 'action';
  unsanitizedApiName: 'register-security-zone';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerSecurityZone: registerSecurityZone = {
  apiName: 'registerSecurityZone',
  type: 'action',
  unsanitizedApiName: 'register-security-zone',
  osdkMetadata: $osdkMetadata,
};
