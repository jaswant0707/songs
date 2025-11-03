"use client";

import { create } from "zustand";
import type { Song } from "@/lib/types";

interface MusicPlayerState {
  playlist: Song[];
  currentSong: Song | null;
  isPlaying: boolean;
  listeningHistory: Song[];
  progress: number;
  volume: number;
  isMuted: boolean;
  setProgress: (progress: number) => void;
  setPlaylist: (songs: Song[]) => void;
  playSong: (song: Song, playlist?: Song[]) => void;
  togglePlay: () => void;
  playNext: () => void;
  playPrev: () => void;
  addToHistory: (song: Song) => void;
  setVolume: (volume: number) => void;
  setIsMuted: (isMuted: boolean) => void;
  set: (partial: Partial<MusicPlayerState> | ((state: MusicPlayerState) => Partial<MusicPlayerState>)) => void;
}

export const useMusicPlayer = create<MusicPlayerState>((set, get) => ({
  playlist: [],
  currentSong: null,
  isPlaying: false,
  listeningHistory: [],
  progress: 0,
  volume: 1,
  isMuted: false,
  
  setProgress: (progress) => set({ progress }),
  setVolume: (volume) => set({ volume, isMuted: volume === 0 }),
  setIsMuted: (isMuted) => set({ isMuted }),
  set: (updater) => set(updater),

  setPlaylist: (songs) => {
    set({ playlist: songs });
    if (songs.length > 0 && !get().currentSong) {
      set({ currentSong: songs[0], progress: 0 });
      get().addToHistory(songs[0]);
    }
  },

  playSong: (song, playlist) => {
    const newPlaylist = playlist || get().playlist;
    if (newPlaylist.length === 0 && !playlist) {
      newPlaylist.push(song);
    }
    
    let songIndex = newPlaylist.findIndex((s) => s.id === song.id);
    if(songIndex === -1) {
      newPlaylist.unshift(song);
      songIndex = 0;
    }

    set({
      currentSong: song,
      isPlaying: true,
      playlist: newPlaylist,
      progress: 0,
    });
    get().addToHistory(song);
  },
  
  togglePlay: () => {
    if (get().currentSong) {
      set((state) => ({ isPlaying: !state.isPlaying }));
    }
  },
  
  playNext: () => {
    const { playlist, currentSong } = get();
    if (!currentSong || playlist.length === 0) return;

    const currentIndex = playlist.findIndex((s) => s.id === currentSong.id);
    const nextIndex = (currentIndex + 1) % playlist.length;
    const nextSong = playlist[nextIndex];
    set({ currentSong: nextSong, isPlaying: true, progress: 0 });
    get().addToHistory(nextSong);
  },

  playPrev: () => {
    const { playlist, currentSong } = get();
    if (!currentSong || playlist.length === 0) return;

    const currentIndex = playlist.findIndex((s) => s.id === currentSong.id);
    const prevIndex = (currentIndex - 1 + playlist.length) % playlist.length;
    const prevSong = playlist[prevIndex];
    set({ currentSong: prevSong, isPlaying: true, progress: 0 });
    get().addToHistory(prevSong);
  },

  addToHistory: (song) => {
    set((state) => {
      const newHistory = [
        song,
        ...state.listeningHistory.filter((s) => s.id !== song.id),
      ].slice(0, 20); // Keep history limited
      return { listeningHistory: newHistory };
    });
  },
}));
