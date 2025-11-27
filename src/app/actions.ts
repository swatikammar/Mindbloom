'use server';

import { generateInitialGoalSuggestions } from '@/ai/flows/generate-initial-goal-suggestions';
import { getPersonalizedRecommendations } from '@/ai/flows/personalized-resource-recommendations';
import type { Message } from '@/lib/types';

export async function getInitialSuggestions() {
  try {
    const result = await generateInitialGoalSuggestions({
      userDescription:
        'A new user seeking to improve their mental well-being and explore ways to manage stress and anxiety.',
    });
    return {
      type: 'success',
      suggestions: result.suggestedGoals,
    };
  } catch (e) {
    console.error(e);
    return {
      type: 'error',
      message: 'Failed to generate initial suggestions. Please try again later.',
    };
  }
}

export async function getChatResponse(chatHistory: Message[]) {
  const conversationText = chatHistory
    .map((msg) => `${msg.role}: ${msg.content}`)
    .join('\n');
  
  const lastUserMessage = chatHistory.findLast(m => m.role === 'user');

  try {
    const result = await getPersonalizedRecommendations({
      mood: lastUserMessage?.content as string || "neutral", // Simplification for now
      conversationHistory: conversationText,
      trackedData: 'No specific data tracked yet.',
    });

    if (result.recommendations && result.recommendations.length > 0) {
      return {
        type: 'success',
        recommendations: result.recommendations,
      };
    } else {
      return {
        type: 'success',
        message: "I'm here to listen. Tell me more about what's on your mind.",
      };
    }
  } catch (e) {
    console.error(e);
    return {
      type: 'error',
      message: 'I had trouble processing that. Could you try rephrasing?',
    };
  }
}
