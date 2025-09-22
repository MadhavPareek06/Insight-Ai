/* tslint:disable */
/* eslint-disable */
//  This file was automatically generated and should not be edited.

export type Photo = {
  __typename: "Photo",
  createdAt: string,
  detectedText?: Array< string | null > | null,
  id: string,
  labels?: Array< string | null > | null,
  owner?: string | null,
  s3Key: string,
  updatedAt: string,
};

export type ModelPhotoFilterInput = {
  and?: Array< ModelPhotoFilterInput | null > | null,
  createdAt?: ModelStringInput | null,
  detectedText?: ModelStringInput | null,
  id?: ModelIDInput | null,
  labels?: ModelStringInput | null,
  not?: ModelPhotoFilterInput | null,
  or?: Array< ModelPhotoFilterInput | null > | null,
  owner?: ModelStringInput | null,
  s3Key?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
};

export type ModelStringInput = {
  attributeExists?: boolean | null,
  attributeType?: ModelAttributeTypes | null,
  beginsWith?: string | null,
  between?: Array< string | null > | null,
  contains?: string | null,
  eq?: string | null,
  ge?: string | null,
  gt?: string | null,
  le?: string | null,
  lt?: string | null,
  ne?: string | null,
  notContains?: string | null,
  size?: ModelSizeInput | null,
};

export enum ModelAttributeTypes {
  _null = "_null",
  binary = "binary",
  binarySet = "binarySet",
  bool = "bool",
  list = "list",
  map = "map",
  number = "number",
  numberSet = "numberSet",
  string = "string",
  stringSet = "stringSet",
}


export type ModelSizeInput = {
  between?: Array< number | null > | null,
  eq?: number | null,
  ge?: number | null,
  gt?: number | null,
  le?: number | null,
  lt?: number | null,
  ne?: number | null,
};

export type ModelIDInput = {
  attributeExists?: boolean | null,
  attributeType?: ModelAttributeTypes | null,
  beginsWith?: string | null,
  between?: Array< string | null > | null,
  contains?: string | null,
  eq?: string | null,
  ge?: string | null,
  gt?: string | null,
  le?: string | null,
  lt?: string | null,
  ne?: string | null,
  notContains?: string | null,
  size?: ModelSizeInput | null,
};

export type ModelPhotoConnection = {
  __typename: "ModelPhotoConnection",
  items:  Array<Photo | null >,
  nextToken?: string | null,
};

export type ModelPhotoConditionInput = {
  and?: Array< ModelPhotoConditionInput | null > | null,
  createdAt?: ModelStringInput | null,
  detectedText?: ModelStringInput | null,
  labels?: ModelStringInput | null,
  not?: ModelPhotoConditionInput | null,
  or?: Array< ModelPhotoConditionInput | null > | null,
  owner?: ModelStringInput | null,
  s3Key?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
};

export type CreatePhotoInput = {
  detectedText?: Array< string | null > | null,
  id?: string | null,
  labels?: Array< string | null > | null,
  owner?: string | null,
  s3Key: string,
};

export type DeletePhotoInput = {
  id: string,
};

export type UpdatePhotoInput = {
  detectedText?: Array< string | null > | null,
  id: string,
  labels?: Array< string | null > | null,
  owner?: string | null,
  s3Key?: string | null,
};

export type ModelSubscriptionPhotoFilterInput = {
  and?: Array< ModelSubscriptionPhotoFilterInput | null > | null,
  createdAt?: ModelSubscriptionStringInput | null,
  detectedText?: ModelSubscriptionStringInput | null,
  id?: ModelSubscriptionIDInput | null,
  labels?: ModelSubscriptionStringInput | null,
  or?: Array< ModelSubscriptionPhotoFilterInput | null > | null,
  owner?: ModelStringInput | null,
  s3Key?: ModelSubscriptionStringInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
};

export type ModelSubscriptionStringInput = {
  beginsWith?: string | null,
  between?: Array< string | null > | null,
  contains?: string | null,
  eq?: string | null,
  ge?: string | null,
  gt?: string | null,
  in?: Array< string | null > | null,
  le?: string | null,
  lt?: string | null,
  ne?: string | null,
  notContains?: string | null,
  notIn?: Array< string | null > | null,
};

export type ModelSubscriptionIDInput = {
  beginsWith?: string | null,
  between?: Array< string | null > | null,
  contains?: string | null,
  eq?: string | null,
  ge?: string | null,
  gt?: string | null,
  in?: Array< string | null > | null,
  le?: string | null,
  lt?: string | null,
  ne?: string | null,
  notContains?: string | null,
  notIn?: Array< string | null > | null,
};

export type GetPhotoQueryVariables = {
  id: string,
};

export type GetPhotoQuery = {
  getPhoto?:  {
    __typename: "Photo",
    createdAt: string,
    detectedText?: Array< string | null > | null,
    id: string,
    labels?: Array< string | null > | null,
    owner?: string | null,
    s3Key: string,
    updatedAt: string,
  } | null,
};

export type ListPhotosQueryVariables = {
  filter?: ModelPhotoFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type ListPhotosQuery = {
  listPhotos?:  {
    __typename: "ModelPhotoConnection",
    items:  Array< {
      __typename: "Photo",
      createdAt: string,
      detectedText?: Array< string | null > | null,
      id: string,
      labels?: Array< string | null > | null,
      owner?: string | null,
      s3Key: string,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type CreatePhotoMutationVariables = {
  condition?: ModelPhotoConditionInput | null,
  input: CreatePhotoInput,
};

export type CreatePhotoMutation = {
  createPhoto?:  {
    __typename: "Photo",
    createdAt: string,
    detectedText?: Array< string | null > | null,
    id: string,
    labels?: Array< string | null > | null,
    owner?: string | null,
    s3Key: string,
    updatedAt: string,
  } | null,
};

export type DeletePhotoMutationVariables = {
  condition?: ModelPhotoConditionInput | null,
  input: DeletePhotoInput,
};

export type DeletePhotoMutation = {
  deletePhoto?:  {
    __typename: "Photo",
    createdAt: string,
    detectedText?: Array< string | null > | null,
    id: string,
    labels?: Array< string | null > | null,
    owner?: string | null,
    s3Key: string,
    updatedAt: string,
  } | null,
};

export type StartProcessingMutationVariables = {
  s3Key: string,
};

export type StartProcessingMutation = {
  startProcessing?: string | null,
};

export type UpdatePhotoMutationVariables = {
  condition?: ModelPhotoConditionInput | null,
  input: UpdatePhotoInput,
};

export type UpdatePhotoMutation = {
  updatePhoto?:  {
    __typename: "Photo",
    createdAt: string,
    detectedText?: Array< string | null > | null,
    id: string,
    labels?: Array< string | null > | null,
    owner?: string | null,
    s3Key: string,
    updatedAt: string,
  } | null,
};

export type OnCreatePhotoSubscriptionVariables = {
  filter?: ModelSubscriptionPhotoFilterInput | null,
  owner?: string | null,
};

export type OnCreatePhotoSubscription = {
  onCreatePhoto?:  {
    __typename: "Photo",
    createdAt: string,
    detectedText?: Array< string | null > | null,
    id: string,
    labels?: Array< string | null > | null,
    owner?: string | null,
    s3Key: string,
    updatedAt: string,
  } | null,
};

export type OnDeletePhotoSubscriptionVariables = {
  filter?: ModelSubscriptionPhotoFilterInput | null,
  owner?: string | null,
};

export type OnDeletePhotoSubscription = {
  onDeletePhoto?:  {
    __typename: "Photo",
    createdAt: string,
    detectedText?: Array< string | null > | null,
    id: string,
    labels?: Array< string | null > | null,
    owner?: string | null,
    s3Key: string,
    updatedAt: string,
  } | null,
};

export type OnUpdatePhotoSubscriptionVariables = {
  filter?: ModelSubscriptionPhotoFilterInput | null,
  owner?: string | null,
};

export type OnUpdatePhotoSubscription = {
  onUpdatePhoto?:  {
    __typename: "Photo",
    createdAt: string,
    detectedText?: Array< string | null > | null,
    id: string,
    labels?: Array< string | null > | null,
    owner?: string | null,
    s3Key: string,
    updatedAt: string,
  } | null,
};
