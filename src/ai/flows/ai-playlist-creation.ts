'use server';

/**
 * @fileOverview This file defines a Genkit flow for creating AI-powered playlists based on user listening history and preferences.
 *
 * The flow takes user listening history as input and generates a playlist of songs that the user might enjoy.
 * @module ai/flows/ai-playlist-creation
 *
 * @function createAIPlaylist -  The function that triggers the playlist creation flow.
 * @typedef {Object} AIPlaylistInput - The input type for the createAIPlaylist function, which includes the user's listening history.
 * @typedef {Object} AIPlaylistOutput - The output type for the createAIPlaylist function, which includes the generated playlist of songs.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIPlaylistInputSchema = z.object({
  listeningHistory: z
    .array(z.string())
    .describe('An array of song names and artists representing the user\'s listening history.'),
});
export type AIPlaylistInput = z.infer<typeof AIPlaylistInputSchema>;

const AIPlaylistOutputSchema = z.object({
  playlist: z
    .array(z.string())
    .describe('An array of song names and artists representing the generated playlist.'),
});
export type AIPlaylistOutput = z.infer<typeof AIPlaylistOutputSchema>;

export async function createAIPlaylist(input: AIPlaylistInput): Promise<AIPlaylistOutput> {
  return aiPlaylistFlow(input);
}

const aiPlaylistPrompt = ai.definePrompt({
  name: 'aiPlaylistPrompt',
  input: {schema: AIPlaylistInputSchema},
  output: {schema: AIPlaylistOutputSchema},
  prompt: `You are a playlist generation AI.  Given a user's listening history, create a playlist of songs that the user might enjoy.

Listening History:
{{#each listeningHistory}}- {{{this}}}
{{/each}}
`,
});

const aiPlaylistFlow = ai.defineFlow(
  {
    name: 'aiPlaylistFlow',
    inputSchema: AIPlaylistInputSchema,
    outputSchema: AIPlaylistOutputSchema,
  },
  async input => {
    const {output} = await aiPlaylistPrompt(input);
    return output!;
  }
);
