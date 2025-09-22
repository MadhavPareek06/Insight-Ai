// This file safely bridges the backend schema with the frontend
import type { Schema as BackendSchema } from '../amplify/data/resource';

declare global {
  type Schema = BackendSchema;
}