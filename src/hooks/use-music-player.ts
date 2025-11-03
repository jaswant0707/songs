
"use client";

import { create } from "zustand";
import type { Song } from "@/lib/types";
import * as React from 'react';
import { createPlaylistAction } from "@/app/actions";

interface MusicPlayerState {
  playlist: Song[];
  currentSong: Song | null;
  isPlaying: boolean;
  listeningHistory: Song[];
  progress: number;
  volume: number;
  isMuted: boolean;
  audioRef: React.RefObject<HTMLAudioElement> | null;
  setProgress: (progress: number) => void;
  setPlaylist: (songs: Song[]) => void;
  playSong: (song: Song, playlist?: Song[]) => void;
  togglePlay: () => void;
  playNext: () => void;
  playPrev: () => void;
  addToHistory: (song: Song) => void;
  setVolume: (volume: number) => void;
  setIsMuted: (isMuted: boolean) => void;
  setAudioRef: (ref: React.RefObject<HTMLAudioElement>) => void;
  autoPlayNextSong: () => Promise<void>;
}

export const useMusicPlayer = create<MusicPlayerState>((set, get) => ({
  playlist: [],
  currentSong: null,
  isPlaying: false,
  listeningHistory: [],
  progress: 0,
  volume: 1,
  isMuted: false,
  audioRef: null,
  
  setAudioRef: (ref) => set({ audioRef: ref }),
  setProgress: (progress) => set({ progress }),
  setVolume: (volume) => {
    const { audioRef } = get();
    if (audioRef?.current) {
      audioRef.current.volume = volume;
    }
    set({ volume, isMuted: volume === 0 });
  },
  setIsMuted: (isMuted) => {
    const { audioRef, volume } = get();
    if (audioRef?.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
    set({ isMuted });
  },

  setPlaylist: (songs) => {
    const currentPlaylist = get().playlist;
    const playlistChanged = JSON.stringify(currentPlaylist) !== JSON.stringify(songs);
    
    if (playlistChanged) {
        set({ playlist: songs });
    }

    // Only set the first song if there's no current song, to avoid interrupting playback
    if (songs.length > 0 && !get().currentSong) {
      set({ currentSong: songs[0], progress: 0, isPlaying: false });
    }
  },
  
  playSong: (song, playlist) => {
    const { currentSong, audioRef } = get();
    
    // If it's the same song, just toggle play/pause
    if (currentSong?.id === song.id) {
      get().togglePlay();
      return;
    }

    if (playlist) {
      const playlistChanged = JSON.stringify(get().playlist) !== JSON.stringify(playlist);
      if (playlistChanged) {
        set({ playlist });
      }
    }

    set({ currentSong: song, progress: 0, isPlaying: true });
    get().addToHistory(song);

    // The audio element is re-rendered with a new key in music-player.tsx.
    // We need to wait for the DOM to update and the new audioRef to be set.
    // A timeout of 0 pushes this to the next tick in the event loop.
    setTimeout(() => {
      const { audioRef: newAudioRef } = get();
      if (newAudioRef?.current) {
        newAudioRef.current.load(); // Explicitly load the new source
        newAudioRef.current.play().catch(error => {
          console.error("Audio play failed on new song:", error);
          set({ isPlaying: false });
        });
      }
    }, 0);
  },
  
  togglePlay: () => {
    const { isPlaying, currentSong, audioRef } = get();
    if (!currentSong || !audioRef?.current) return;
    
    const audio = audioRef.current;
    if (isPlaying) {
      audio.pause();
    } else {
      audio.play().catch(error => {
        console.error("Audio play failed on toggle:", error);
        // Don't set isPlaying to false here if it's an interruption
      });
    }
    set({ isPlaying: !isPlaying });
  },
  
  playNext: () => {
    const { playlist, currentSong } = get();
    if (!currentSong || playlist.length === 0) return;

    const currentIndex = playlist.findIndex((s) => s.id === currentSong.id);
    const nextIndex = (currentIndex + 1) % playlist.length;
    const nextSong = playlist[nextIndex];
    if (nextSong) {
      get().playSong(nextSong);
    }
  },

  playPrev: () => {
    const { playlist, currentSong, audioRef } = get();
    if (!currentSong || playlist.length === 0 || !audioRef?.current) return;
    
    // If song has played for more than 3 seconds, restart it
    if (audioRef.current.currentTime > 3) {
      audioRef.current.currentTime = 0;
      return;
    }

    const currentIndex = playlist.findIndex((s) => s.id === currentSong.id);
    const prevIndex = (currentIndex - 1 + playlist.length) % playlist.length;
    const prevSong = playlist[prevIndex];
    if (prevSong) {
      get().playSong(prevSong);
    }
  },

  addToHistory: (song) => {
    set((state) => {
      // Avoid adding duplicates to the top of the history
      if (state.listeningHistory[0]?.id === song.id) {
        return {};
      }
      const newHistory = [
        song,
        ...state.listeningHistory.filter((s) => s.id !== song.id),
      ].slice(0, 20); // Keep history to a reasonable length
      return { listeningHistory: newHistory };
    });
  },

  autoPlayNextSong: async () => {
    const { listeningHistory, playlist, currentSong } = get();

    // Check if it's the last song in the current *visible* playlist
    const currentIndex = playlist.findIndex(s => s.id === currentSong?.id);
    const isLastSongInPlaylist = currentIndex === playlist.length - 1;

    // If there's listening history and we're at the end of a playlist, fetch more songs
    if (listeningHistory.length > 0 && isLastSongInPlaylist) {
      const historyStrings = listeningHistory.map(s => `${s.title} - ${s.artist}`);
      try {
        const nextSongs = await createPlaylistAction(historyStrings);
        if (nextSongs.length > 0) {
            // Find a song that isn't already in the history to avoid immediate repeats
            const nextSong = nextSongs.find(ns => !listeningHistory.some(hs => hs.title === ns.title && hs.artist === ns.artist)) || nextSongs[0];
            if (nextSong) {
                // Add the new song to the playlist and play it
                set(state => ({ playlist: [...state.playlist, nextSong] }));
                get().playSong(nextSong);
                return; // Exit after starting the new song
            }
        }
      } catch (error) {
        console.error("Failed to fetch AI playlist for autoplay:", error);
        // Fallback to normal playNext if AI fails
      }
    }
    
    // Default behavior: play the next song in the existing playlist
    get().playNext();
  },
}));
