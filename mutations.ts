/* tslint:disable */
/* eslint-disable */
// this is an auto generated file. This will be overwritten

import * as APITypes from "./API";
type GeneratedMutation<InputType, OutputType> = string & {
  __generatedMutationInput: InputType;
  __generatedMutationOutput: OutputType;
};

export const createPhoto = /* GraphQL */ `mutation CreatePhoto(
  $condition: ModelPhotoConditionInput
  $input: CreatePhotoInput!
) {
  createPhoto(condition: $condition, input: $input) {
    createdAt
    detectedText
    id
    labels
    owner
    s3Key
    updatedAt
    __typename
  }
}
` as GeneratedMutation<
  APITypes.CreatePhotoMutationVariables,
  APITypes.CreatePhotoMutation
>;
export const deletePhoto = /* GraphQL */ `mutation DeletePhoto(
  $condition: ModelPhotoConditionInput
  $input: DeletePhotoInput!
) {
  deletePhoto(condition: $condition, input: $input) {
    createdAt
    detectedText
    id
    labels
    owner
    s3Key
    updatedAt
    __typename
  }
}
` as GeneratedMutation<
  APITypes.DeletePhotoMutationVariables,
  APITypes.DeletePhotoMutation
>;
export const startProcessing = /* GraphQL */ `mutation StartProcessing($s3Key: String!) {
  startProcessing(s3Key: $s3Key)
}
` as GeneratedMutation<
  APITypes.StartProcessingMutationVariables,
  APITypes.StartProcessingMutation
>;
export const updatePhoto = /* GraphQL */ `mutation UpdatePhoto(
  $condition: ModelPhotoConditionInput
  $input: UpdatePhotoInput!
) {
  updatePhoto(condition: $condition, input: $input) {
    createdAt
    detectedText
    id
    labels
    owner
    s3Key
    updatedAt
    __typename
  }
}
` as GeneratedMutation<
  APITypes.UpdatePhotoMutationVariables,
  APITypes.UpdatePhotoMutation
>;
