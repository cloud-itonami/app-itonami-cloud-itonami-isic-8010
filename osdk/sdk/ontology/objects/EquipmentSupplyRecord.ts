import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { GuardShiftSchedule } from './GuardShiftSchedule.js';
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

export namespace EquipmentSupplyRecord {
  export type PropertyKeys =
    | 'allocatedGuardId'
    | 'allocationDate'
    | 'createdAt'
    | 'egressPermitted'
    | 'equipmentType'
    | 'executionMode'
    | 'governanceStatus'
    | 'inService'
    | 'quantity'
    | 'returnDate'
    | 'supplyId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly shiftSchedule: GuardShiftSchedule.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AllocatedGuardId'
     */
    readonly allocatedGuardId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AllocationDate'
     */
    readonly allocationDate: $PropType['timestamp'] | undefined;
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
     *   display name: 'EquipmentType'
     */
    readonly equipmentType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'InService'
     */
    readonly inService: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Quantity'
     */
    readonly quantity: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReturnDate'
     */
    readonly returnDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SupplyId'
     */
    readonly supplyId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<EquipmentSupplyRecord, EquipmentSupplyRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EquipmentSupplyRecord.Props = keyof EquipmentSupplyRecord.Props,
  > = $Osdk.Instance<EquipmentSupplyRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EquipmentSupplyRecord.Props = keyof EquipmentSupplyRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface EquipmentSupplyRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'EquipmentSupplyRecord';
  primaryKeyApiName: 'supplyId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: EquipmentSupplyRecord.ObjectSet;
    props: EquipmentSupplyRecord.Props;
    linksType: EquipmentSupplyRecord.Links;
    strictProps: EquipmentSupplyRecord.StrictProps;
    requiredProps: 'supplyId';
    apiName: 'EquipmentSupplyRecord';
    description: 'A coordination record for equipment and uniform supply allocation to guards.';
    displayName: 'Equipment Supply Record';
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
      shiftSchedule: $ObjectMetadata.Link<GuardShiftSchedule, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'supplyId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AllocatedGuardId'
       */
      allocatedGuardId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AllocationDate'
       */
      allocationDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'EquipmentType'
       */
      equipmentType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InService'
       */
      inService: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Quantity'
       */
      quantity: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReturnDate'
       */
      returnDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SupplyId'
       */
      supplyId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.EquipmentSupplyRecord';
    status: 'ACTIVE';
    titleProperty: 'supplyId';
    type: 'object';
    visibility: undefined;
  };
}

export const EquipmentSupplyRecord = {
  type: 'object',
  apiName: 'EquipmentSupplyRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'supplyId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.EquipmentSupplyRecord',
  },
} satisfies EquipmentSupplyRecord & { internalDoNotUseMetadata: { rid: string } } as EquipmentSupplyRecord;
