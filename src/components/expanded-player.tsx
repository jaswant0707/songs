'use client';

import * as React from 'react';
import Image from 'next/image';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  ChevronDown,
  Volume2,
  VolumeX,
  Volume1,
  Loader2,
} from 'lucide-react';
import { useMusicPlayer } from '@/hooks/use-music-player';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';
import { getLyricsAction } from '@/app/actions';
import { useIsMobile } from '@/hooks/use-mobile';
import { ScrollArea } from './ui/scroll-area';

export function ExpandedPlayer() {
  const {
    currentSong,
    isPlaying,
    progress,
    duration,
    volume,
    isMuted,
    audioRef,
    togglePlay,
    playNext,
    playPrev,
    handleSeek,
    setVolume,
    setIsMuted,
    toggleExpanded,
  } = useMusicPlayer();

  const [lyrics, setLyrics] = React.useState('');
  const [isLoadingLyrics, setIsLoadingLyrics] = React.useState(false);
  const isMobile = useIsMobile();

  React.useEffect(() => {
    if (currentSong) {
      setIsLoadingLyrics(true);
      setLyrics('');
      getLyricsAction(currentSong.title, currentSong.artist)
        .then(setLyrics)
        .finally(() => setIsLoadingLyrics(false));
    }
  }, [currentSong]);

  const formatTime = (seconds: number) => {
    if (isNaN(seconds) || seconds < 0) return '0:00';
    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const currentTime = audioRef?.current ? audioRef.current.currentTime : 0;
  const VolumeIcon = isMuted || volume === 0 ? VolumeX : volume < 0.5 ? Volume1 : Volume2;

  if (!currentSong) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-lg animate-in fade-in-0 slide-in-from-bottom-full">
      <div className="container mx-auto h-full flex flex-col items-center justify-center p-4 md:p-8">
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleExpanded}
          className="absolute top-4 right-4 md:top-6 md:right-8"
        >
          <ChevronDown className="h-6 w-6" />
        </Button>

        <div className="flex-1 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 w-full max-w-6xl">
          <div className="w-full max-w-sm md:max-w-md aspect-square relative">
            <Image
              src={currentSong.artwork}
              alt={currentSong.title}
              fill
              className={cn(
                'rounded-full object-cover shadow-2xl',
                isPlaying && 'animate-spin'
              )}
              style={{ animationDuration: '20s' }}
              data-ai-hint="album cover"
            />
             <div className="absolute inset-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-background rounded-full border-8 border-card"></div>
          </div>

          <div className="flex-1 w-full flex flex-col items-center md:items-start text-center md:text-left h-full max-h-[300px] md:max-h-none">
            <h2 className="text-3xl md:text-5xl font-bold font-headline truncate max-w-full">{currentSong.title}</h2>
            <p className="text-xl md:text-2xl text-muted-foreground mt-2">{currentSong.artist}</p>
            
            <ScrollArea className="w-full flex-1 mt-6 md:mt-8">
              {isLoadingLyrics ? (
                <div className="flex items-center justify-center h-full">
                  <Loader2 className="w-8 h-8 text-primary animate-spin" />
                </div>
              ) : (
                <p className="whitespace-pre-wrap text-lg md:text-xl leading-relaxed text-foreground/80">
                  {lyrics}
                </p>
              )}
            </ScrollArea>
          </div>
        </div>

        <div className="w-full max-w-2xl mt-8">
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
                />
                <span className="text-xs text-muted-foreground w-10">
                {formatTime(duration)}
                </span>
            </div>
            <div className="flex items-center justify-center gap-2 md:gap-4 mt-4">
                <Button
                variant="ghost"
                size="icon"
                onClick={playPrev}
                disabled={!currentSong}
                className="rounded-full h-14 w-14"
                >
                <SkipBack className="h-6 w-6" />
                </Button>
                <Button
                variant="default"
                size="icon"
                onClick={togglePlay}
                disabled={!currentSong}
                className="h-16 w-16 rounded-full bg-primary hover:bg-primary/90"
                >
                {isPlaying ? (
                    <Pause className="h-8 w-8 fill-primary-foreground" />
                ) : (
                    <Play className="h-8 w-8 fill-primary-foreground pl-1" />
                )}
                </Button>
                <Button
                variant="ghost"
                size="icon"
                onClick={playNext}
                disabled={!currentSong}
                className="rounded-full h-14 w-14"
                >
                <SkipForward className="h-6 w-6" />
                </Button>
            </div>
            {!isMobile && (
                <div className="flex items-center justify-center gap-2 mt-4 w-full max-w-xs mx-auto">
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setIsMuted(!isMuted)}
                    >
                        <VolumeIcon className="h-5 w-5" />
                    </Button>
                    <Slider
                        value={[isMuted ? 0 : volume * 100]}
                        onValueChange={(value) => setVolume(value[0] / 100)}
                        max={100}
                        step={1}
                        className="w-full"
                    />
                </div>
            )}
        </div>
      </div>
    </div>
  );
}
