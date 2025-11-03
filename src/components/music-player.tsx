"use client";

import * as React from "react";
import Image from "next/image";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Volume1,
} from "lucide-react";
import { useMusicPlayer } from "@/hooks/use-music-player";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";

export function MusicPlayer() {
  const {
    currentSong,
    isPlaying,
    togglePlay,
    playNext,
    playPrev,
    progress,
    setProgress,
    volume,
    setVolume,
    isMuted,
    setIsMuted,
    set,
  } = useMusicPlayer();
  
  const audioRef = React.useRef<HTMLAudioElement>(null);

  React.useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => {
            set((state) => ({...state, isPlaying: false }));
        });
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentSong, set]);

  React.useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
      audioRef.current.muted = isMuted;
    }
  }, [volume, isMuted]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setProgress((audioRef.current.currentTime / audioRef.current.duration) * 100);
    }
  };
  
  const handleSeek = (value: number[]) => {
     if (audioRef.current && currentSong) {
        const newTime = (value[0] / 100) * currentSong.duration;
        audioRef.current.currentTime = newTime;
        setProgress(value[0]);
     }
  };

  const handleVolumeChange = (value: number[]) => {
    setVolume(value[0]);
  };
  
  if (!currentSong) {
    return (
      <div className="h-[90px] w-full flex-shrink-0 bg-gradient-to-t from-background via-background to-transparent" />
    );
  }

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const VolumeIcon = isMuted || volume === 0 ? VolumeX : volume < 0.5 ? Volume1 : Volume2;

  return (
    <div className={cn(
      "h-[90px] w-full flex-shrink-0 backdrop-blur-xl bg-card/80 border-t border-border/50 transition-all duration-500",
      currentSong ? "translate-y-0" : "translate-y-full"
    )}>
       <audio
        ref={audioRef}
        src={currentSong.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={playNext}
        onLoadedData={() => {
            if(isPlaying && audioRef.current) {
                audioRef.current.play().catch(() => set((state) => ({...state, isPlaying: false })));
            }
        }}
      />
      <div className="container mx-auto h-full flex items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-4 w-1/4">
          <Image
            src={currentSong.artwork}
            alt={currentSong.title}
            width={56}
            height={56}
            className="rounded-md object-cover"
            data-ai-hint="album cover"
          />
          <div>
            <p className="font-semibold text-sm truncate">{currentSong.title}</p>
            <p className="text-xs text-muted-foreground truncate">{currentSong.artist}</p>
          </div>
        </div>

        <div className="flex flex-col items-center gap-2 w-1/2 max-w-lg">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={playPrev} className="rounded-full">
              <SkipBack className="h-5 w-5" />
            </Button>
            <Button
              variant="default"
              size="icon"
              onClick={() => togglePlay()}
              className="h-12 w-12 rounded-full bg-primary hover:bg-primary/90"
            >
              {isPlaying ? <Pause className="h-6 w-6 fill-primary-foreground" /> : <Play className="h-6 w-6 fill-primary-foreground" />}
            </Button>
            <Button variant="ghost" size="icon" onClick={playNext} className="rounded-full">
              <SkipForward className="h-5 w-5" />
            </Button>
          </div>
          <div className="w-full flex items-center gap-2">
            <span className="text-xs text-muted-foreground w-10 text-right">{formatTime(progress / 100 * currentSong.duration)}</span>
            <Slider
              value={[progress]}
              max={100}
              step={1}
              className="w-full"
              onValueChange={handleSeek}
            />
            <span className="text-xs text-muted-foreground w-10">{formatTime(currentSong.duration)}</span>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 w-1/4">
          <Button variant="ghost" size="icon" onClick={() => setIsMuted(!isMuted)}>
            <VolumeIcon className="h-5 w-5" />
          </Button>
          <Slider
            defaultValue={[1]}
            value={[volume]}
            onValueChange={handleVolumeChange}
            max={1}
            step={0.01}
            className="w-[100px]"
          />
        </div>
      </div>
    </div>
  );
}
