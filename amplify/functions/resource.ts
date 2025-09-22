import { defineFunction } from '@aws-amplify/backend';
import { data } from '../data/resource.js';
import { storage } from '../storage/resource.js';

export const photoProcessor = defineFunction({
  entry: './photo-processor.ts',
  memoryMB: 512,
  timeoutSeconds: 30,
  references: {
    photoTable: data.resources.tables.Photo,
    storageBucket: storage.resources.bucket,
  }
});