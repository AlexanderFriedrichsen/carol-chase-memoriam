import { TimelineEvent } from "@/types";

export const CAROL_BIO = {
  fullName: "Carol Irene Newton Andrews Chase",
  displayName: "Carol Chase",
  birthDate: "September 20, 1938",
  birthPlace: "Burlington, Vermont",
  tagline: "A Life Lived in Full Color",
};

export const SECTION_IDS = {
  hero: "hero",
  herStory: "her-story",
  photos: "photos",
  music: "music",
  audioStories: "audio-stories",
  share: "share",
  memories: "memories",
} as const;

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    year: "1938",
    title: "A Vermont Beginning",
    description:
      "Carol Irene Newton was born on September 20th in Burlington, Vermont — a bright spark from the very start.",
  },
  {
    year: "1956",
    title: "UVM and a Calling",
    description:
      "Carol attended the University of Vermont, where she discovered her passion for education and earned her teaching degree.",
  },
  {
    year: "~1960",
    title: "Saratoga Springs",
    description:
      "Her first teaching job brought her to Saratoga Springs, New York, where she began shaping young minds in 1st through 3rd grade.",
  },
  {
    year: "1960s",
    title: "A Family of Her Own",
    description:
      "Carol raised three wonderful children — Heather, Guy, and Kelly — pouring love and energy into every moment.",
  },
  {
    year: "1970s–80s",
    title: "The Energizer Bunny",
    description:
      "Tennis, golf, running, swimming — Carol did it all. A true athlete and social butterfly, she was always on the move and always the life of the party.",
  },
  {
    year: "All Years",
    title: "The Christmas Party Queen",
    description:
      "Carol's legendary Christmas parties brought everyone together. She loved hosting, and her gatherings were the highlight of every holiday season.",
  },
  {
    year: "Every Morning",
    title: "The Crossword Queen",
    description:
      "Sharp, competitive, and always keeping her brain active — Carol never met a crossword puzzle she couldn't conquer.",
  },
  {
    year: "Later Years",
    title: "Shedding Her Coat",
    description:
      "When her teaching career ended, Carol shed her coat and never looked back. She embraced her fierce independence, traveling far and living life entirely on her own terms.",
  },
];

export const NAV_LINKS = [
  { label: "Her Story", href: `#${SECTION_IDS.herStory}` },
  { label: "Photos", href: `#${SECTION_IDS.photos}` },
  { label: "Music", href: `#${SECTION_IDS.music}` },
  { label: "Audio", href: `#${SECTION_IDS.audioStories}` },
  { label: "Share", href: `#${SECTION_IDS.share}` },
  { label: "Memories", href: `#${SECTION_IDS.memories}` },
];
