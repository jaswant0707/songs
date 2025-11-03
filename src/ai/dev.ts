'use server';
/**
 * @fileOverview This file is the main entry point for Genkit dev server.
 *
 * It imports all the flows that should be available in the Genkit dev UI.
 */
import { config } from 'dotenv';
config();

import '@/ai/flows/ai-playlist-creation.ts';
import '@/ai/flows/ai-song-search.ts';
import '@/ai/flows/ai-lyrics-search.ts';
