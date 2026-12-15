import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace prepareBriefingDraft {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    contentSummary: {
      displayName: 'ContentSummary';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reviewStatus: {
      displayName: 'ReviewStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    title: {
      displayName: 'Title';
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
   * Generates a staff-support briefing draft for office review; sets reviewStatus to pending-review and records an audit entry.
   */
  export interface Params {
    readonly contentSummary: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly reviewStatus: ActionParam.PrimitiveType<'string'>;

    readonly title: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Generates a staff-support briefing draft for office review; sets reviewStatus to pending-review and records an audit entry.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: prepareBriefingDraft.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<prepareBriefingDraft.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Generates a staff-support briefing draft for office review; sets reviewStatus to pending-review and records an audit entry.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} contentSummary
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} reviewStatus
 * @param {ActionParam.PrimitiveType<"string">} title
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface prepareBriefingDraft extends ActionDefinition<prepareBriefingDraft.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'prepareBriefingDraft';
    description: 'Generates a staff-support briefing draft for office review; sets reviewStatus to pending-review and records an audit entry.';
    displayName: 'Prepare Briefing Draft';
    modifiedEntities: {
      BriefingDocument: {
        created: true;
        modified: false;
      };
    };
    parameters: prepareBriefingDraft.ParamsDefinition;
    rid: 'ri.action.prepare-briefing-draft';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'prepare-briefing-draft';

    signatures: prepareBriefingDraft.Signatures;
  };
  apiName: 'prepareBriefingDraft';
  type: 'action';
  unsanitizedApiName: 'prepare-briefing-draft';
  osdkMetadata: typeof $osdkMetadata;
}

export const prepareBriefingDraft: prepareBriefingDraft = {
  apiName: 'prepareBriefingDraft',
  type: 'action',
  unsanitizedApiName: 'prepare-briefing-draft',
  osdkMetadata: $osdkMetadata,
};
