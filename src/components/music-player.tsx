
'use client';

import React from 'react';
import Image from 'next/image';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Volume1,
} from 'lucide-react';
import { useMusicPlayer } from '@/hooks/use-music-player';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';
import { useIsMobile } from '@/hooks/use-mobile';

export function MusicPlayer() {
  const {
    currentSong,
    isPlaying,
    togglePlay,
    playNext,
    playPrev,
    progress,
    volume,
    setVolume,
    isMuted,
    setIsMuted,
    audioRef,
    setAudioRef,
    handleTimeUpdate,
    handleSeek,
    autoPlayNextSong,
    duration,
    toggleExpanded,
    isExpanded,
  } = useMusicPlayer();
  
  const isMobile = useIsMobile();

  const localAudioRef = React.useRef<HTMLAudioElement>(null);
  
  React.useEffect(() => {
    if (localAudioRef.current) {
      setAudioRef(localAudioRef);
    }
  }, [setAudioRef]);
  
  const VolumeIcon =
  isMuted || volume === 0 ? VolumeX : volume < 0.5 ? Volume1 : Volume2;
  const currentTime = audioRef?.current ? audioRef.current.currentTime : 0;
  
  const formatTime = (seconds: number) => {
    if (isNaN(seconds) || seconds < 0) return '0:00';
    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const [isClient, setIsClient] = React.useState(false);
  React.useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <div
      className={cn(
        'fixed bottom-0 left-0 right-0 h-[90px] w-full flex-shrink-0 backdrop-blur-xl bg-card/80 border-t border-border/50 transition-transform duration-300 z-50',
        isMobile ? 'bottom-16' : 'bottom-0',
        currentSong ? 'translate-y-0' : 'translate-y-full',
        !isExpanded && 'cursor-pointer'
      )}
      onClick={() => !isExpanded && toggleExpanded()}
    >
        <audio
          key={currentSong?.id}
          ref={localAudioRef}
          src={currentSong?.url}
          onTimeUpdate={handleTimeUpdate}
          onEnded={autoPlayNextSong}
          onError={(e) =>
            console.error(
              'Audio Error:',
              (e.target as HTMLAudioElement).error
            )
          }
        />
      <div className="container mx-auto h-full flex items-center justify-between px-4 md:px-6 pointer-events-none">
        <div className="flex items-center gap-4 w-1/3 min-w-0">
          {currentSong && (
            <>
              <Image
                src={currentSong.artwork}
                alt={currentSong.title}
                width={56}
                height={56}
                className="rounded-md object-cover"
                data-ai-hint="album cover"
              />
              <div className="hidden md:block overflow-hidden">
                <p className="font-semibold text-sm truncate">
                  {currentSong.title}
                </p>
                <p className="text-xs text-muted-foreground truncate">
                  {currentSong.artist}
                </p>
              </div>
            </>
          )}
        </div>

        <div className="flex flex-col items-center gap-2 w-full md:w-1/2 max-w-lg pointer-events-auto">
          <div className="flex items-center gap-2 md:gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={(e) => { e.stopPropagation(); playPrev(); }}
              disabled={!currentSong}
              className="rounded-full"
            >
              <SkipBack className="h-5 w-5" />
            </Button>
            <Button
              variant="default"
              size="icon"
              onClick={(e) => { e.stopPropagation(); togglePlay(); }}
              disabled={!currentSong}
              className="h-12 w-12 rounded-full bg-primary hover:bg-primary/90"
            >
              {isPlaying ? (
                <Pause className="h-6 w-6 fill-primary-foreground" />
              ) : (
                <Play className="h-6 w-6 fill-primary-foreground pl-[2px]" />
              )}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={(e) => { e.stopPropagation(); playNext(); }}
              disabled={!currentSong}
              className="rounded-full"
            >
              <SkipForward className="h-5 w-5" />
            </Button>
          </div>
          <div className="w-full flex items-center gap-2">
            <span className="text-xs text-muted-foreground w-10 text-right">
              {formatTime(currentTime)}
            </span>
            <Slider
              value={[progress]}
              max={100}
              step={1}
              disabled={!currentSong}
              className="w-full"
              onValueChange={handleSeek}
              onClick={(e) => e.stopPropagation()}
            />
            <span className="text-xs text-muted-foreground w-10">
              {formatTime(duration)}
            </span>
          </div>
        </div>
        
        <div className={cn("items-center justify-end gap-2 w-1/4 flex pointer-events-auto")}>
           {isClient && !isMobile && (
            <>
              <Button
                variant="ghost"
                size="icon"
                onClick={(e) => { e.stopPropagation(); setIsMuted(!isMuted); }}
              >
                <VolumeIcon className="h-5 w-5" />
              </Button>
              <Slider
                value={[isMuted ? 0 : volume * 100]}
                onValueChange={(value) => setVolume(value[0] / 100)}
                max={100}
                step={1}
                className="w-[100px]"
                onClick={(e) => e.stopPropagation()}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
