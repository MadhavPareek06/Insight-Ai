import { defineStorage } from '@aws-amplify/backend-storage';

export const storage = defineStorage({
  name: 'insight-ai-storage',
  access: (allow) => ({
    'private/{entity_id}/*': [
      allow.entity('identity').to(['read', 'write', 'delete']),
    ],
  }),
});