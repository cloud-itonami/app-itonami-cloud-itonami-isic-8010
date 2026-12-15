import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace allocateEquipment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    allocatedGuardId: {
      displayName: 'AllocatedGuardId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    allocationDate: {
      displayName: 'AllocationDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    equipmentType: {
      displayName: 'EquipmentType';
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
    inService: {
      displayName: 'InService';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    quantity: {
      displayName: 'Quantity';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    returnDate: {
      displayName: 'ReturnDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    supplyId: {
      displayName: 'SupplyId';
      multiplicity: false;
      nullable: false;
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
   * Creates an equipment or uniform supply allocation record linking equipment to a guard shift.
   */
  export interface Params {
    readonly allocatedGuardId: ActionParam.PrimitiveType<'string'>;

    readonly allocationDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly equipmentType: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inService?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly quantity: ActionParam.PrimitiveType<'integer'>;

    readonly returnDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly supplyId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates an equipment or uniform supply allocation record linking equipment to a guard shift.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: allocateEquipment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<allocateEquipment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates an equipment or uniform supply allocation record linking equipment to a guard shift.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} allocatedGuardId
 * @param {ActionParam.PrimitiveType<"timestamp">} [allocationDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} equipmentType
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [inService]
 * @param {ActionParam.PrimitiveType<"integer">} quantity
 * @param {ActionParam.PrimitiveType<"timestamp">} [returnDate]
 * @param {ActionParam.PrimitiveType<"string">} supplyId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface allocateEquipment extends ActionDefinition<allocateEquipment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'allocateEquipment';
    description: 'Creates an equipment or uniform supply allocation record linking equipment to a guard shift.';
    displayName: 'Allocate Equipment';
    modifiedEntities: {
      EquipmentSupplyRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: allocateEquipment.ParamsDefinition;
    rid: 'ri.action.allocate-equipment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'allocate-equipment';

    signatures: allocateEquipment.Signatures;
  };
  apiName: 'allocateEquipment';
  type: 'action';
  unsanitizedApiName: 'allocate-equipment';
  osdkMetadata: typeof $osdkMetadata;
}

export const allocateEquipment: allocateEquipment = {
  apiName: 'allocateEquipment',
  type: 'action',
  unsanitizedApiName: 'allocate-equipment',
  osdkMetadata: $osdkMetadata,
};
