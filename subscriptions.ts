/* tslint:disable */
/* eslint-disable */
// this is an auto generated file. This will be overwritten

import * as APITypes from "./API";
type GeneratedSubscription<InputType, OutputType> = string & {
  __generatedSubscriptionInput: InputType;
  __generatedSubscriptionOutput: OutputType;
};

export const onCreatePhoto = /* GraphQL */ `subscription OnCreatePhoto(
  $filter: ModelSubscriptionPhotoFilterInput
  $owner: String
) {
  onCreatePhoto(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnCreatePhotoSubscriptionVariables,
  APITypes.OnCreatePhotoSubscription
>;
export const onDeletePhoto = /* GraphQL */ `subscription OnDeletePhoto(
  $filter: ModelSubscriptionPhotoFilterInput
  $owner: String
) {
  onDeletePhoto(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnDeletePhotoSubscriptionVariables,
  APITypes.OnDeletePhotoSubscription
>;
export const onUpdatePhoto = /* GraphQL */ `subscription OnUpdatePhoto(
  $filter: ModelSubscriptionPhotoFilterInput
  $owner: String
) {
  onUpdatePhoto(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnUpdatePhotoSubscriptionVariables,
  APITypes.OnUpdatePhotoSubscription
>;
