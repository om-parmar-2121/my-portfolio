export type Photo = {
  id: string;
  src: string;
  alt: string;
  caption?: string;
};

export type Track = {
  id: string;
  title: string;
  artist: string;
  artwork: string;
  durationSeconds?: number;
  src: string;
};

export const photos: Photo[] = [
  { id: "nature-9", src: "/assets/gallery/Nature 9.jpg", alt: "Sheep grazing in a green field between a lake and a rocky ridge." },
  { id: "nature-10", src: "/assets/gallery/Nature 10.jpg", alt: "Red clouds at sunset reflected in calm water around a line of rocks." },
  { id: "nature-11", src: "/assets/gallery/Nature 11.jpg", alt: "A cluster of buildings built into a cliff above a forested valley." },
  { id: "nature-12", src: "/assets/gallery/Nature 12.jpg", alt: "A turquoise river winding through a valley beneath steep mountains." },
  { id: "nature-13", src: "/assets/gallery/Nature 13.jpg", alt: "A white sheep standing in tall grass with mountains behind it." },
];

const musicPath = "/assets/music/";

// Track names, artists, durations and cover images come from the supplied Opus files.
export const tracks: Track[] = [
  { id: "i-wanna-be-yours", title: "I Wanna Be Yours", artist: "Arctic Monkeys", durationSeconds: 183, artwork: musicPath + "i-wanna-be-yours.jpg", src: musicPath + "Arctic Monkeys - I Wanna Be Yours.opus" },
  { id: "kalyani", title: "KALYANI (Remix)", artist: "ARJN", durationSeconds: 269, artwork: musicPath + "kalyani.jpg", src: musicPath + "ARJN - KALYANI (Remix).opus" },
  { id: "brooklyn-baby", title: "Brooklyn Baby", artist: "Lana Del Rey", durationSeconds: 351, artwork: musicPath + "brooklyn-baby.jpg", src: musicPath + "Lana Del Rey - Brooklyn Baby.opus" },
  { id: "young-and-beautiful", title: "Young And Beautiful", artist: "Lana Del Rey", durationSeconds: 236, artwork: musicPath + "young-and-beautiful.jpg", src: musicPath + "Lana Del Rey - Young And Beautiful.opus" },
  { id: "loser", title: "Loser", artist: "Tame Impala", durationSeconds: 223, artwork: musicPath + "loser.jpg", src: musicPath + "Tame Impala - Loser.opus" },
];
