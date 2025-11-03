"use client";

import { AppNav } from "@/components/app-nav";
import { MusicPlayer } from "@/components/music-player";
import { useAudioPlayback, useMusicPlayer } from "@/hooks/use-music-player";
import { useIsMobile } from "@/hooks/use-mobile";
import { ExpandedPlayer } from "./expanded-player";

function AudioPlaybackManager() {
  useAudioPlayback();
  return null;
}

export function AppProviders({ children }: { children: React.ReactNode }) {
  const isMobile = useIsMobile();
  const { isExpanded } = useMusicPlayer();
  return (
    <div className="relative flex min-h-screen flex-col">
      <AppNav />
      <main className="flex-1 pb-24 md:pb-0">{children}</main>
      <MusicPlayer />
      {isExpanded && <ExpandedPlayer />}
      <AudioPlaybackManager />
    </div>
  );
}
