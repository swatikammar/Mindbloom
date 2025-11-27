'use server';

/**
 * @fileOverview Generates initial mental health goal suggestions for new users.
 *
 * - generateInitialGoalSuggestions - A function that suggests initial mental health goals.
 * - GoalSuggestionsInput - The input type for the generateInitialGoalSuggestions function.
 * - GoalSuggestionsOutput - The return type for the generateInitialGoalSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GoalSuggestionsInputSchema = z.object({
  userDescription: z
    .string()
    .describe(
      'A brief description of the user, their current mental state, and their areas of concern.'
    ),
});
export type GoalSuggestionsInput = z.infer<typeof GoalSuggestionsInputSchema>;

const GoalSuggestionsOutputSchema = z.object({
  suggestedGoals: z
    .array(z.string())
    .describe('A list of suggested mental health goals for the user.'),
});
export type GoalSuggestionsOutput = z.infer<typeof GoalSuggestionsOutputSchema>;

export async function generateInitialGoalSuggestions(
  input: GoalSuggestionsInput
): Promise<GoalSuggestionsOutput> {
  return generateInitialGoalSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateInitialGoalSuggestionsPrompt',
  input: {schema: GoalSuggestionsInputSchema},
  output: {schema: GoalSuggestionsOutputSchema},
  prompt: `You are a mental health expert who suggests initial goals for new users based on their description.

  Consider common areas of focus such as stress reduction, improved sleep, mindfulness, and healthy relationships.

  Generate a list of 3-5 specific and measurable goals that the user can start with.

  User Description: {{{userDescription}}}
  Goals:`,
});

const generateInitialGoalSuggestionsFlow = ai.defineFlow(
  {
    name: 'generateInitialGoalSuggestionsFlow',
    inputSchema: GoalSuggestionsInputSchema,
    outputSchema: GoalSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
