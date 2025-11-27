'use server';
/**
 * @fileOverview This file defines a Genkit flow for providing personalized mental health resource recommendations.
 *
 * The flow takes user's mood, conversation history, and tracked data as input and recommends relevant resources
 * such as articles, exercises, and support groups. The flow uses a prompt to generate recommendations based on
 * the input data.
 *
 * @exported
 * - `getPersonalizedRecommendations`: A function that takes `PersonalizedResourceInput` and returns a Promise of `PersonalizedResourceOutput`.
 * - `PersonalizedResourceInput`: The input type for the `getPersonalizedRecommendations` function.
 * - `PersonalizedResourceOutput`: The output type for the `getPersonalizedRecommendations` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Define the input schema for the personalized resource recommendation flow
const PersonalizedResourceInputSchema = z.object({
  mood: z.string().describe('The current mood of the user.'),
  conversationHistory: z
    .string()
    .describe('The recent conversation history of the user.'),
  trackedData: z
    .string()
    .describe('Any tracked data, such as sleep patterns or activity levels.'),
});
export type PersonalizedResourceInput = z.infer<
  typeof PersonalizedResourceInputSchema
>;

// Define the output schema for the personalized resource recommendation flow
const PersonalizedResourceOutputSchema = z.object({
  recommendations: z
    .array(
      z.object({
        title: z.string().describe('The title of the recommended resource.'),
        description: z
          .string()
          .describe(
            'A brief description of the resource. This is used for articles and support groups.'
          )
          .optional(),
        steps: z
          .array(z.string())
          .describe(
            'A list of guided steps for the exercise. This is only used for recommendations of type `exercise`.'
          )
          .optional(),
        link: z.string().describe('A link to the resource.'),
        type: z
          .enum(['article', 'exercise', 'support_group'])
          .describe('The type of resource.'),
      })
    )
    .describe('A list of personalized resource recommendations.'),
});
export type PersonalizedResourceOutput = z.infer<
  typeof PersonalizedResourceOutputSchema
>;

// Define the Genkit flow for personalized resource recommendations
export async function getPersonalizedRecommendations(
  input: PersonalizedResourceInput
): Promise<PersonalizedResourceOutput> {
  return personalizedResourceRecommendationsFlow(input);
}

const personalizedResourcePrompt = ai.definePrompt({
  name: 'personalizedResourcePrompt',
  input: {schema: PersonalizedResourceInputSchema},
  output: {schema: PersonalizedResourceOutputSchema},
  prompt: `Based on the user's current mood, conversation history, and tracked data, provide personalized recommendations for mental health resources.

Mood: {{{mood}}}
Conversation History: {{{conversationHistory}}}
Tracked Data: {{{trackedData}}}

Consider resources such as articles, exercises, and support groups. Be specific and provide actionable recommendations.

- For recommendations of type 'exercise', provide a 'steps' array with clear, guided steps.
- For 'article' and 'support_group', provide a 'description'.

Format the resources in a JSON array of objects. Each object should have a title, link, type, and either a description or a steps array.`,
});

const personalizedResourceRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedResourceRecommendationsFlow',
    inputSchema: PersonalizedResourceInputSchema,
    outputSchema: PersonalizedResourceOutputSchema,
  },
  async input => {
    const {output} = await personalizedResourcePrompt(input);
    return output!;
  }
);
