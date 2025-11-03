"use client";

import { useMusicPlayer } from "@/hooks/use-music-player";
import type { Song } from "@/lib/types";
import { Button } from "./ui/button";
import { Play } from "lucide-react";

export function PlayButton({ song }: { song: Song }) {
  const { playSong } = useMusicPlayer();

  return (
    <Button
      variant="default"
      size="icon"
      className="h-12 w-12 rounded-full bg-primary hover:bg-primary/90 shadow-lg"
      onClick={(e) => {
        e.preventDefault();
        playSong(song);
      }}
    >
      <Play className="h-6 w-6 fill-primary-foreground" />
    </Button>
  );
}
