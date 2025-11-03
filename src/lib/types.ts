export type Song = {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: number; // in seconds
  artwork: string; // URL
  url: string; // URL to audio file (will be dummy)
};

export type Playlist = {
  id: string;
  name: string;
  songs: Song[];
  description?: string;
};
