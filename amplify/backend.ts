import { defineBackend } from '@aws-amplify/backend';
import { auth } from './auth/resource.js';
import { data } from './data/resource.js';
import { storage } from './storage/resource.js';
import { photoProcessor } from './functions/resource.js';
import { Effect, PolicyStatement } from 'aws-cdk-lib/aws-iam';

const backend = defineBackend({ auth, data, storage, photoProcessor });

backend.photoProcessor.resources.lambda.addToRolePolicy(
  new PolicyStatement({
    effect: Effect.ALLOW,
    actions: ['rekognition:DetectLabels', 'rekognition:DetectText'],
    resources: ['*'],
  })
);
backend.photoProcessor.resources.lambda.addToRolePolicy(
  new PolicyStatement({
    effect: Effect.ALLOW,
    actions: ['s3:GetObject'],
    resources: [`${backend.storage.resources.bucket.bucketArn}/*`],
  })
);
backend.data.resources.tables.Photo.grantWriteData(backend.photoProcessor.resources.lambda);