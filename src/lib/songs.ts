import type { Song } from './types';

export const localSongs: Song[] = [
  {
    id: 'local-01',
    title: 'Sunrise Groove',
    artist: 'The Dawnbreakers',
    album: 'Morning Rhythms',
    duration: 210,
    artwork: 'https://picsum.photos/seed/1/600/600',
    url: '#',
  },
  {
    id: 'local-02',
    title: 'Midnight Wanderer',
    artist: 'Luna Spectral',
    album: 'City Dreams',
    duration: 185,
    artwork: 'https://picsum.photos/seed/3/600/600',
    url: '#',
  },
  {
    id: 'local-03',
    title: 'Forest Echoes',
    artist: 'Sylva',
    album: 'Whispers of the Woods',
    duration: 240,
    artwork: 'https://picsum.photos/seed/10/600/600',
    url: '#',
  },
  {
    id: 'local-04',
    title: 'Coastal Drive',
    artist: 'Ocean Drive',
    album: 'Horizon Lines',
    duration: 195,
    artwork: 'https://picsum.photos/seed/7/600/600',
    url: '#',
  },
  {
    id: 'local-05',
    title: 'Retro Vision',
    artist: 'VHS Dreams',
    album: 'Nostalgia Tapes',
    duration: 220,
    artwork: 'https://picsum.photos/seed/13/600/600',
    url: '#',
  },
   {
    id: 'local-06',
    title: 'Starlight Serenade',
    artist: 'Cosmic Drift',
    album: 'Galactic Journeys',
    duration: 260,
    artwork: 'https://picsum.photos/seed/6/600/600',
    url: '#',
  },
  {
    id: 'local-07',
    title: 'Urban Pulse',
    artist: 'Metro Knights',
    album: 'Streetlights & Beats',
    duration: 170,
    artwork: 'https://picsum.photos/seed/11/600/600',
    url: '#',
  },
  {
    id: 'local-08',
    title: 'Mountain Anthem',
    artist: 'Apex Rise',
    album: 'Summit',
    duration: 280,
    artwork: 'https://picsum.photos/seed/12/600/600',
    url: '#',
  },
  {
    id: 'local-09',
    title: 'Vivid Dreams',
    artist: 'Kaleido',
    album: 'Colorwave',
    duration: 200,
    artwork: 'https://picsum.photos/seed/14/600/600',
    url: '#',
  },
  {
    id: 'local-10',
    title: 'Monochrome Heart',
    artist: 'The Silhouettes',
    album: 'Shades of Gray',
    duration: 190,
    artwork: 'https://picsum.photos/seed/15/600/600',
    url: '#',
  },
];


export const featuredSongs: Song[] = [
  ...localSongs.slice(0, 6)
];
