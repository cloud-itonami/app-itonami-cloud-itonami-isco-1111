import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitCorrespondenceResponse {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    responseStatus: {
      displayName: 'ResponseStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sentAt: {
      displayName: 'SentAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    subjectLine: {
      displayName: 'SubjectLine';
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
    verificationRequired: {
      displayName: 'VerificationRequired';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
  };

  /**
   * Submits a drafted response to constituent correspondence; requires verificationRequired to be resolved and human approval before sending.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly responseStatus: ActionParam.PrimitiveType<'string'>;

    readonly sentAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly subjectLine: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationRequired: ActionParam.PrimitiveType<'boolean'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submits a drafted response to constituent correspondence; requires verificationRequired to be resolved and human approval before sending.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitCorrespondenceResponse.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitCorrespondenceResponse.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submits a drafted response to constituent correspondence; requires verificationRequired to be resolved and human approval before sending.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} responseStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [sentAt]
 * @param {ActionParam.PrimitiveType<"string">} subjectLine
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"boolean">} verificationRequired
 */
export interface submitCorrespondenceResponse extends ActionDefinition<submitCorrespondenceResponse.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitCorrespondenceResponse';
    description: 'Submits a drafted response to constituent correspondence; requires verificationRequired to be resolved and human approval before sending.';
    displayName: 'Submit Correspondence Response';
    modifiedEntities: {
      ConstituentCorrespondence: {
        created: true;
        modified: false;
      };
    };
    parameters: submitCorrespondenceResponse.ParamsDefinition;
    rid: 'ri.action.submit-correspondence-response';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-correspondence-response';

    signatures: submitCorrespondenceResponse.Signatures;
  };
  apiName: 'submitCorrespondenceResponse';
  type: 'action';
  unsanitizedApiName: 'submit-correspondence-response';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitCorrespondenceResponse: submitCorrespondenceResponse = {
  apiName: 'submitCorrespondenceResponse',
  type: 'action',
  unsanitizedApiName: 'submit-correspondence-response',
  osdkMetadata: $osdkMetadata,
};
