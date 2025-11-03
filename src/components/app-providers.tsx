"use client";

import { SidebarProvider } from "@/components/ui/sidebar";
import { AppNav } from "@/components/app-nav";
import { MusicPlayer } from "@/components/music-player";
import { useIsMobile } from "@/hooks/use-mobile";
import { useAudioPlayback } from "@/hooks/use-music-player";


function AudioPlaybackManager() {
  useAudioPlayback();
  return null;
}

export function AppProviders({ children }: { children: React.ReactNode }) {
  const isMobile = useIsMobile();

  return (
    <div className="relative flex min-h-screen flex-col">
      <AppNav />
      <div className="flex-1">{children}</div>
      <MusicPlayer />
      <AudioPlaybackManager />
    </div>
  );
}
