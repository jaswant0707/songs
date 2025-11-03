"use client";

import * as React from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { searchSongsAction } from "@/app/actions";
import type { Song } from "@/lib/types";
import { Search, Loader2 } from "lucide-react";
import { useMusicPlayer } from "@/hooks/use-music-player";
import Image from "next/image";
import { PlayButton } from "@/components/play-button";

export default function SearchPage() {
  const [query, setQuery] = React.useState("");
  const [results, setResults] = React.useState<Song[]>([]);
  const [isLoading, setIsLoading] = React.useState(false);
  const { playSong } = useMusicPlayer();

  const handleSearch = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!query) return;
    setIsLoading(true);
    const searchResults = await searchSongsAction(query);
    setResults(searchResults);
    setIsLoading(false);
  };

  return (
    <div className="flex-1 space-y-8 p-8 md:p-12">
      <h1 className="text-4xl font-bold tracking-tighter font-headline">AI Music Search</h1>
      <form onSubmit={handleSearch} className="flex w-full max-w-2xl items-center space-x-2">
        <Input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="e.g., 'upbeat rock songs from the 90s'"
          className="h-12 text-base"
        />
        <Button type="submit" size="lg" disabled={isLoading}>
          {isLoading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Search className="mr-2 h-4 w-4" />
          )}
          Search
        </Button>
      </form>

      {isLoading && (
        <div className="flex justify-center py-10">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      )}

      {!isLoading && results.length > 0 && (
        <div className="space-y-4 pt-6">
          <h2 className="text-2xl font-semibold tracking-tight">Search Results</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {results.map((song) => (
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
                  <p className="text-sm text-muted-foreground truncate">{song.artist}</p>
                </div>
                <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                  <PlayButton song={song} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {!isLoading && results.length === 0 && (
         <div className="flex flex-col items-center justify-center text-center py-20 border-2 border-dashed rounded-lg">
            <Search className="w-16 h-16 text-muted-foreground mb-4"/>
            <h3 className="text-xl font-semibold">Discover New Music</h3>
            <p className="text-muted-foreground mt-2">Use the power of AI to find songs, artists, or playlists.</p>
        </div>
      )}
    </div>
  );
}
