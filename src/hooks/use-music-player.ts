"use client";

import { create } from "zustand";
import type { Song } from "@/lib/types";
import * as React from 'react';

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
  set: (updater) => set(updater),

  setPlaylist: (songs) => {
    set({ playlist: songs });
    if (songs.length > 0 && !get().currentSong) {
      // Don't auto-play, just set the first song
      set({ currentSong: songs[0], progress: 0 });
    }
  },

  playSong: (song, playlist) => {
    const { audioRef, currentSong } = get();
    const newPlaylist = playlist || get().playlist;
    
    if (newPlaylist.length === 0 && !playlist) {
      newPlaylist.push(song);
    }
    
    let songIndex = newPlaylist.findIndex((s) => s.id === song.id);
    if(songIndex === -1) {
      newPlaylist.unshift(song);
      songIndex = 0;
    }

    if (currentSong?.id === song.id && audioRef?.current) {
      // It's the same song, just toggle play/pause
      get().togglePlay();
      return;
    }

    set({
      currentSong: song,
      playlist: newPlaylist,
      progress: 0,
      isPlaying: true // Set to true to start playing immediately
    });
    get().addToHistory(song);
    
    if (audioRef?.current) {
      // We need to load the new source and play it.
      audioRef.current.src = song.url;
      audioRef.current.load(); // Important to load the new source
      audioRef.current.play().catch(error => {
        console.error("Audio play failed on new song:", error);
        set({ isPlaying: false });
      });
    }
  },
  
  togglePlay: () => {
    const { isPlaying, currentSong, audioRef } = get();
    if (currentSong && audioRef?.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        // When user explicitly clicks play, try to play.
        audioRef.current.play().catch(error => {
          console.error("Audio play failed on toggle:", error);
          set({ isPlaying: false });
        });
      }
      set({ isPlaying: !isPlaying });
    }
  },
  
  playNext: () => {
    const { playlist, currentSong } = get();
    if (!currentSong || playlist.length === 0) return;

    const currentIndex = playlist.findIndex((s) => s.id === currentSong.id);
    const nextIndex = (currentIndex + 1) % playlist.length;
    const nextSong = playlist[nextIndex];
    if (nextSong) {
      get().playSong(nextSong, playlist);
    }
  },

  playPrev: () => {
    const { playlist, currentSong, audioRef } = get();
    if (!currentSong || playlist.length === 0 || !audioRef?.current) return;
    
    // If song is more than 3 seconds in, restart it. Otherwise, go to prev.
    if (audioRef.current.currentTime > 3) {
      audioRef.current.currentTime = 0;
      return;
    }

    const currentIndex = playlist.findIndex((s) => s.id === currentSong.id);
    const prevIndex = (currentIndex - 1 + playlist.length) % playlist.length;
    const prevSong = playlist[prevIndex];
    if (prevSong) {
      get().playSong(prevSong, playlist);
    }
  },

  addToHistory: (song) => {
    set((state) => {
      // Avoid adding duplicates at the very beginning of the history
      if (state.listeningHistory[0]?.id === song.id) {
        return {};
      }
      const newHistory = [
        song,
        ...state.listeningHistory.filter((s) => s.id !== song.id),
      ].slice(0, 20); // Keep history limited
      return { listeningHistory: newHistory };
    });
  },
}));