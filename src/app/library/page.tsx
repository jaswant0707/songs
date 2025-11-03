"use client";

import * as React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { localSongs } from "@/lib/songs";
import type { Song } from "@/lib/types";
import { useMusicPlayer } from "@/hooks/use-music-player";
import { HardDriveIcon } from "lucide-react";
import { PlayButton } from "@/components/play-button";

export default function LibraryPage() {
  const [isScanning, setIsScanning] = React.useState(false);
  const [progress, setProgress] = React.useState(0);
  const [scannedSongs, setScannedSongs] = React.useState<Song[]>([]);
  const { setPlaylist } = useMusicPlayer();

  const handleScan = () => {
    setIsScanning(true);
    setProgress(0);
    setScannedSongs([]);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsScanning(false);
          setScannedSongs(localSongs);
          setPlaylist(localSongs);
          return 100;
        }
        return prev + 10;
      });
    }, 150);
  };

  return (
    <div className="flex-1 space-y-8 p-8 md:p-12">
      <div className="flex items-center justify-between space-y-2">
        <h1 className="text-4xl font-bold tracking-tighter font-headline">Your Library</h1>
        {!isScanning && (
          <Button onClick={handleScan} disabled={isScanning}>
            <HardDriveIcon className="mr-2 h-4 w-4" />
            Scan for Music
          </Button>
        )}
      </div>

      {isScanning && (
        <div className="space-y-4">
          <p className="text-muted-foreground">Scanning your device for music files...</p>
          <Progress value={progress} className="w-full" />
        </div>
      )}

      {scannedSongs.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold tracking-tight">
            Found {scannedSongs.length} Songs
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {scannedSongs.map((song) => (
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
      
      {!isScanning && scannedSongs.length === 0 && (
        <div className="flex flex-col items-center justify-center text-center py-20 border-2 border-dashed rounded-lg">
            <HardDriveIcon className="w-16 h-16 text-muted-foreground mb-4"/>
            <h3 className="text-xl font-semibold">Your library is empty</h3>
            <p className="text-muted-foreground mt-2">Scan your device to add your music.</p>
        </div>
      )}
    </div>
  );
}
