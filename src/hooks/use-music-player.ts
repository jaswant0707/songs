
"use client";

import * as React from 'react';
import { create } from "zustand";
import type { Song } from "@/lib/types";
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

    if (songs.length > 0 && !get().currentSong) {
      get().playSong(songs[0], songs);
    }
  },
  
  playSong: (song, playlist) => {
    const { currentSong, audioRef } = get();
    
    if (currentSong?.id === song.id) {
      get().togglePlay();
      return;
    }

    if (playlist) {
      set({ playlist });
    } else if (get().playlist.length === 0) {
      set({ playlist: [song] });
    }
    
    set({ currentSong: song, isPlaying: false, progress: 0 });
    get().addToHistory(song);
    
    if (audioRef?.current) {
      audioRef.current.src = song.url;
      audioRef.current.load();
      audioRef.current.play().then(() => {
        set({ isPlaying: true });
      }).catch(error => {
        console.error("Audio play failed on new song:", error);
        set({ isPlaying: false });
      });
    }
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
      });
    }
    set({ isPlaying: !isPlaying });
  },
  
  playNext: () => {
    const { playlist, currentSong } = get();
    if (!currentSong || playlist.length === 0) return;

    const currentIndex = playlist.findIndex((s) => s.id === currentSong.id);
    let nextIndex = (currentIndex + 1);
    if (nextIndex >= playlist.length) {
      get().autoPlayNextSong();
      return;
    }
    
    const nextSong = playlist[nextIndex];
    if (nextSong) {
      get().playSong(nextSong);
    }
  },

  playPrev: () => {
    const { playlist, currentSong, audioRef } = get();
    if (!currentSong || playlist.length === 0 || !audioRef?.current) return;
    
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
      if (state.listeningHistory[0]?.id === song.id) {
        return {};
      }
      const newHistory = [
        song,
        ...state.listeningHistory.filter((s) => s.id !== song.id),
      ].slice(0, 20); 
      return { listeningHistory: newHistory };
    });
  },

  autoPlayNextSong: async () => {
    const { listeningHistory, playNext, playlist, currentSong } = get();
    
    const currentIndex = playlist.findIndex(s => s.id === currentSong?.id);
    const isLastSongInPlaylist = currentIndex === playlist.length - 1;

    if (listeningHistory.length > 0 && isLastSongInPlaylist) {
      const historyStrings = listeningHistory.map(s => `${s.title} - ${s.artist}`);
      try {
        const nextSongs = await createPlaylistAction(historyStrings);
        if (nextSongs.length > 0) {
            const nextSong = nextSongs.find(ns => !playlist.some(s => s.title === ns.title && s.artist === ns.artist)) || nextSongs[0];
            if (nextSong) {
                set(state => ({ playlist: [...state.playlist, nextSong] }));
                get().playSong(nextSong);
                return;
            }
        }
      } catch (error) {
        console.error("Failed to fetch AI playlist for autoplay:", error);
      }
    }
    
    playNext();
  },
}));
