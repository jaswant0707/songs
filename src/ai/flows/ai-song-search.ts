'use server';

/**
 * @fileOverview An AI-powered song search flow.
 *
 * - aiSongSearch - A function that handles song searches using natural language queries.
 * - AISongSearchInput - The input type for the aiSongSearch function.
 * - AISongSearchOutput - The return type for the aiSongSearch function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AISongSearchInputSchema = z.object({
  query: z.string().describe('The natural language query to search for a song.'),
});
export type AISongSearchInput = z.infer<typeof AISongSearchInputSchema>;

const AISongSearchOutputSchema = z.object({
  songs: z
    .array(z.string())
    .describe('A list of 20 trending and relevant song suggestions based on the query. Each string should be in the format "Song Title - Artist Name".'),
});
export type AISongSearchOutput = z.infer<typeof AISongSearchOutputSchema>;

export async function aiSongSearch(input: AISongSearchInput): Promise<AISongSearchOutput> {
  return aiSongSearchFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiSongSearchPrompt',
  input: {schema: AISongSearchInputSchema},
  output: {schema: AISongSearchOutputSchema},
  prompt: `You are a music expert and DJ who knows all the trending songs. The user will provide a query related to music, and you must return a list of 20 popular and trending songs that are highly relevant to the query.

Query: {{{query}}}

Return the list of songs in the format "Song Title - Artist Name".`,
});

const aiSongSearchFlow = ai.defineFlow(
  {
    name: 'aiSongSearchFlow',
    inputSchema: AISongSearchInputSchema,
    outputSchema: AISongSearchOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
