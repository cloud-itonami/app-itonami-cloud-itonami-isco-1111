import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateBillSummary {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    billIdentifier: {
      displayName: 'BillIdentifier';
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
    generatedAt: {
      displayName: 'GeneratedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isProposalOnly: {
      displayName: 'IsProposalOnly';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    summaryText: {
      displayName: 'SummaryText';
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
   * Produces a non-binding bill summary marked as proposal-only; explicitly excludes any voting or sponsorship authority.
   */
  export interface Params {
    readonly billIdentifier: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isProposalOnly: ActionParam.PrimitiveType<'boolean'>;

    readonly summaryText: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Produces a non-binding bill summary marked as proposal-only; explicitly excludes any voting or sponsorship authority.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateBillSummary.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateBillSummary.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Produces a non-binding bill summary marked as proposal-only; explicitly excludes any voting or sponsorship authority.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} billIdentifier
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [generatedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isProposalOnly
 * @param {ActionParam.PrimitiveType<"string">} summaryText
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateBillSummary extends ActionDefinition<generateBillSummary.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateBillSummary';
    description: 'Produces a non-binding bill summary marked as proposal-only; explicitly excludes any voting or sponsorship authority.';
    displayName: 'Generate Bill Summary';
    modifiedEntities: {
      BillSummary: {
        created: true;
        modified: false;
      };
    };
    parameters: generateBillSummary.ParamsDefinition;
    rid: 'ri.action.generate-bill-summary';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-bill-summary';

    signatures: generateBillSummary.Signatures;
  };
  apiName: 'generateBillSummary';
  type: 'action';
  unsanitizedApiName: 'generate-bill-summary';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateBillSummary: generateBillSummary = {
  apiName: 'generateBillSummary',
  type: 'action',
  unsanitizedApiName: 'generate-bill-summary',
  osdkMetadata: $osdkMetadata,
};
