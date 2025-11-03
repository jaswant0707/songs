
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
    <SidebarProvider>
      <div className="flex flex-col h-screen bg-background">
        <div className="flex flex-1 overflow-hidden">
          <AppNav />
          <main className="flex-1 overflow-y-auto">
            {children}
          </main>
        </div>
        <MusicPlayer />
      </div>
      <AudioPlaybackManager />
    </SidebarProvider>
  );
}
