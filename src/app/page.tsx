"use client";

import { useState } from "react";
import Hero from "@/components/sections/Hero";
import StickyNav from "@/components/nav/StickyNav";
import HerStory from "@/components/sections/HerStory";

import Music from "@/components/sections/Music";
import AudioStories from "@/components/sections/AudioStories";
import ShareMemory from "@/components/sections/ShareMemory";
import MemoriesWall from "@/components/sections/MemoriesWall";
import Footer from "@/components/sections/Footer";

export default function Home() {
  const [memoriesRefreshKey, setMemoriesRefreshKey] = useState(0);

  const handleMemorySubmitted = () => {
    setMemoriesRefreshKey((k) => k + 1);
  };

  return (
    <>
      <Hero />
      <StickyNav />
      <HerStory />
      <Music />
      <AudioStories />
      <ShareMemory onMemorySubmitted={handleMemorySubmitted} />
      <MemoriesWall refreshKey={memoriesRefreshKey} />
      <Footer />
    </>
  );
}
