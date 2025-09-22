import { a, defineData } from '@aws-amplify/backend-data';
import { photoProcessor } from '../functions/resource.js';

const schema = a.schema({
  startProcessing: a
    .mutation()
    .arguments({ fileName: a.string().required() })
    .returns(a.string())
    .authorization(allow => [allow.authenticated()])
    .handler(a.handler.function(photoProcessor)),
  Photo: a
    .model({
      owner: a.string(),
      s3Key: a.string().required(),
      labels: a.string().array(),
      detectedText: a.string().array(),
    })
    .authorization((allow) => [allow.owner()]),
});

export type Schema = typeof schema;

export const data = defineData({
  schema,
  authorizationModes: {
    defaultAuthorizationMode: 'userPool',
  },
});