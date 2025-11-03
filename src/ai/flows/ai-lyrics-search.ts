'use server';

/**
 * @fileOverview An AI-powered lyrics search flow.
 *
 * - aiLyricsSearch - A function that handles lyrics searches for a given song.
 * - AILyricsSearchInput - The input type for the aiLyricsSearch function.
 * - AILyricsSearchOutput - The return type for the aiLyricsSearch function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AILyricsSearchInputSchema = z.object({
  title: z.string().describe('The title of the song.'),
  artist: z.string().describe('The artist of the song.'),
});
export type AILyricsSearchInput = z.infer<typeof AILyricsSearchInputSchema>;

const AILyricsSearchOutputSchema = z.object({
  lyrics: z.string().describe('The lyrics of the song.'),
});
export type AILyricsSearchOutput = z.infer<typeof AILyricsSearchOutputSchema>;

export async function aiLyricsSearch(input: AILyricsSearchInput): Promise<AILyricsSearchOutput> {
  return aiLyricsSearchFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiLyricsSearchPrompt',
  input: {schema: AILyricsSearchInputSchema},
  output: {schema: AILyricsSearchOutputSchema},
  prompt: `You are a music expert and know the lyrics to every song. The user will provide a song title and artist. You must return the lyrics for that song.

Song Title: {{{title}}}
Artist: {{{artist}}}

Return only the lyrics. If you cannot find the lyrics, return a message saying "Lyrics not found for this song."`,
});

const aiLyricsSearchFlow = ai.defineFlow(
  {
    name: 'aiLyricsSearchFlow',
    inputSchema: AILyricsSearchInputSchema,
    outputSchema: AILyricsSearchOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
