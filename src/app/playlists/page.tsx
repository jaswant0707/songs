"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { createPlaylistAction } from "@/app/actions";
import { useMusicPlayer } from "@/hooks/use-music-player";
import type { Song } from "@/lib/types";
import { Wand2, Music, Loader2 } from "lucide-react";
import Image from "next/image";
import { PlayButton } from "@/components/play-button";

export default function PlaylistsPage() {
  const [isLoading, setIsLoading] = React.useState(false);
  const [generatedPlaylist, setGeneratedPlaylist] = React.useState<Song[]>([]);
  const { listeningHistory, setPlaylist } = useMusicPlayer();

  const handleCreatePlaylist = async () => {
    setIsLoading(true);
    const historyStrings = listeningHistory.map(s => `${s.title} - ${s.artist}`);
    const playlist = await createPlaylistAction(historyStrings);
    setGeneratedPlaylist(playlist);
    setIsLoading(false);
    if (playlist.length > 0) {
      setPlaylist(playlist);
    }
  };

  return (
    <div className="flex-1 space-y-8 p-8 md:p-12">
      <div className="flex items-center justify-between space-y-2">
        <h1 className="text-4xl font-bold tracking-tighter font-headline">AI Playlists</h1>
        <Button onClick={handleCreatePlaylist} disabled={isLoading || listeningHistory.length === 0}>
          {isLoading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Wand2 className="mr-2 h-4 w-4" />
          )}
          Generate Playlist
        </Button>
      </div>
      
      {listeningHistory.length === 0 && !isLoading && generatedPlaylist.length === 0 && (
         <div className="flex flex-col items-center justify-center text-center py-20 border-2 border-dashed rounded-lg">
            <Music className="w-16 h-16 text-muted-foreground mb-4"/>
            <h3 className="text-xl font-semibold">Start Listening</h3>
            <p className="text-muted-foreground mt-2">Play some songs to build a listening history for AI playlist generation.</p>
        </div>
      )}

      {generatedPlaylist.length > 0 && (
         <div className="space-y-4">
          <h2 className="text-2xl font-semibold tracking-tight">
            Your Fresh Mix
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {generatedPlaylist.map((song) => (
              <div
                key={song.id}
                className="group relative flex items-center gap-4 p-2 rounded-lg hover:bg-card/80 transition-colors"
              >
                <Image
                  src={song.artwork}
                  alt={song.title}
                  width={48}
                  height={48}
                  className="rounded-md"
                  data-ai-hint="album cover"
                />
                <div className="flex-1">
                  <p className="font-semibold truncate">{song.title}</p>
                  <p className="text-sm text-muted-foreground truncate">
                    {song.artist}
                  </p>
                </div>
                 <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <PlayButton song={song} />
                 </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
