export type Photo = { id: string; src: string; alt: string; caption: string };

export type Track = {
  id: string;
  title: string;
  artist: string;
  artwork: string;
  durationSeconds: number;
  src: string;
};

// Add personal image paths under public/ or configured remote image URLs.
export const photos: Photo[] = [];

// Use playable audio URLs or paths under public/, with authorised artwork and audio.
export const tracks: Track[] = [];
