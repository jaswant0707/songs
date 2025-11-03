import type { Song } from './types';

// Dummy audio file URL. In a real app, this would point to a real audio file.
const dummyAudioUrl = "https://storage.googleapis.com/studioprototypefy.appspot.com/dummy-audio.mp3";

export const localSongs: Song[] = [
  {
    id: 'local-01',
    title: 'Sunrise Groove',
    artist: 'The Dawnbreakers',
    album: 'Morning Rhythms',
    duration: 173, // Duration of the dummy audio file
    artwork: 'https://picsum.photos/seed/1/600/600',
    url: dummyAudioUrl,
  },
  {
    id: 'local-02',
    title: 'Midnight Wanderer',
    artist: 'Luna Spectral',
    album: 'City Dreams',
    duration: 173,
    artwork: 'https://picsum.photos/seed/3/600/600',
    url: dummyAudioUrl,
  },
  {
    id: 'local-03',
    title: 'Forest Echoes',
    artist: 'Sylva',
    album: 'Whispers of the Woods',
    duration: 173,
    artwork: 'https://picsum.photos/seed/10/600/600',
    url: dummyAudioUrl,
  },
  {
    id: 'local-04',
    title: 'Coastal Drive',
    artist: 'Ocean Drive',
    album: 'Horizon Lines',
    duration: 173,
    artwork: 'https://picsum.photos/seed/7/600/600',
    url: dummyAudioUrl,
  },
  {
    id: 'local-05',
    title: 'Retro Vision',
    artist: 'VHS Dreams',
    album: 'Nostalgia Tapes',
    duration: 173,
    artwork: 'https://picsum.photos/seed/13/600/600',
    url: dummyAudioUrl,
  },
   {
    id: 'local-06',
    title: 'Starlight Serenade',
    artist: 'Cosmic Drift',
    album: 'Galactic Journeys',
    duration: 173,
    artwork: 'https://picsum.photos/seed/6/600/600',
    url: dummyAudioUrl,
  },
  {
    id: 'local-07',
    title: 'Urban Pulse',
    artist: 'Metro Knights',
    album: 'Streetlights & Beats',
    duration: 173,
    artwork: 'https://picsum.photos/seed/11/600/600',
    url: dummyAudioUrl,
  },
  {
    id: 'local-08',
    title: 'Mountain Anthem',
    artist: 'Apex Rise',
    album: 'Summit',
    duration: 173,
    artwork: 'https://picsum.photos/seed/12/600/600',
    url: dummyAudioUrl,
  },
  {
    id: 'local-09',
    title: 'Vivid Dreams',
    artist: 'Kaleido',
    album: 'Colorwave',
    duration: 173,
    artwork: 'https://picsum.photos/seed/14/600/600',
    url: dummyAudioUrl,
  },
  {
    id: 'local-10',
    title: 'Monochrome Heart',
    artist: 'The Silhouettes',
    album: 'Shades of Gray',
    duration: 173,
    artwork: 'https://picsum.photos/seed/15/600/600',
    url: dummyAudioUrl,
  },
];


export const featuredSongs: Song[] = [
  ...localSongs.slice(0, 6)
];
