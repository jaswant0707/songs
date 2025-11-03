"use server";

import { aiSongSearch } from "@/ai/flows/ai-song-search";
import { createAIPlaylist } from "@/ai/flows/ai-playlist-creation";
import { aiLyricsSearch } from "@/ai/flows/ai-lyrics-search";
import type { Song } from "@/lib/types";

const dummyAudioUrl = "https://storage.googleapis.com/studioprototypefy.appspot.com/dummy-audio.mp3";
const dummyDuration = 173;

export async function searchSongsAction(query: string): Promise<Song[]> {
  if (!query) return [];

  try {
    const result = await aiSongSearch({ query });
    if (!result || !result.songs) {
      return [];
    }

    // Convert string results into Song objects
    return result.songs.map((songStr, index) => {
      const [title, artist] = songStr.split(" - ");
      const seed = query.length + index;
      return {
        id: `ai-${Date.now()}-${index}`,
        title: title || "Unknown Title",
        artist: artist || "Unknown Artist",
        album: "AI Suggestions",
        duration: dummyDuration,
        artwork: `https://picsum.photos/seed/${seed}/600/600`,
        url: dummyAudioUrl,
      };
    });
  } catch (error) {
    console.error("AI search failed:", error);
    return [];
  }
}


export async function createPlaylistAction(listeningHistory: string[]): Promise<Song[]> {
  if (listeningHistory.length === 0) return [];
  
  try {
    const result = await createAIPlaylist({ listeningHistory });
    if (!result || !result.playlist) {
      return [];
    }
    
    // Convert string results into Song objects
    return result.playlist.map((songStr, index) => {
       const [title, artist] = songStr.split(" - ");
       const seed = listeningHistory.join('').length + index;
      return {
        id: `playlist-${Date.now()}-${index}`,
        title: title || "Unknown Title",
        artist: artist || "Unknown Artist",
        album: "AI Generated Playlist",
        duration: dummyDuration,
        artwork: `https://picsum.photos/seed/${seed}/600/600`,
        url: dummyAudioUrl,
      };
    });
  } catch (error)
  {
    console.error("AI playlist creation failed:", error);
    return [];
  }
}

export async function getLyricsAction(title: string, artist: string): Promise<string> {
    if (!title || !artist) return "Lyrics not available.";

    try {
        const result = await aiLyricsSearch({ title, artist });
        return result.lyrics || "Lyrics not found.";
    } catch (error) {
        console.error("AI lyrics search failed:", error);
        return "Could not retrieve lyrics at this time.";
    }
}
