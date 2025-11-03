import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { featuredSongs } from '@/lib/songs';
import { PlayButton } from '@/components/play-button';

export default function HomePage() {
  return (
    <div className="flex-1 space-y-8 p-8 md:p-12 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h1 className="text-4xl font-bold tracking-tighter font-headline">Discover Your Next Favorite Song</h1>
      </div>
      <div>
        <h2 className="text-2xl font-semibold tracking-tight mb-4">
          Featured Songs
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {featuredSongs.map((song) => (
            <Card key={song.id} className="group relative overflow-hidden border-0 shadow-lg bg-card/80 hover:bg-card transition-colors">
              <CardContent className="p-0">
                <div className="aspect-square relative">
                  <Image
                    src={song.artwork}
                    alt={song.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    data-ai-hint="album cover"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                </div>
                <div className="p-3">
                  <h3 className="font-semibold text-sm truncate">{song.title}</h3>
                  <p className="text-xs text-muted-foreground truncate">{song.artist}</p>
                </div>
                <div className="absolute bottom-20 right-3 transform translate-y-4 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  <PlayButton song={song} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
