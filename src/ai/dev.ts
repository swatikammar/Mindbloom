import { config } from 'dotenv';
config();

import '@/ai/flows/summarize-conversation.ts';
import '@/ai/flows/generate-initial-goal-suggestions.ts';
import '@/ai/flows/personalized-resource-recommendations.ts';