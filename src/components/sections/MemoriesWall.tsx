"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { Memory } from "@/types";
import { SECTION_IDS } from "@/lib/constants";
import SectionWrapper from "@/components/ui/SectionWrapper";
import ScrollFadeIn from "@/components/ui/ScrollFadeIn";

interface MemoriesWallProps {
  refreshKey?: number;
}

export default function MemoriesWall({ refreshKey }: MemoriesWallProps) {
  const [memories, setMemories] = useState<Memory[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchMemories = useCallback(async () => {
    try {
      setError(false);
      const res = await fetch("/api/memories");
      if (!res.ok) throw new Error();
      const data = await res.json();
      setMemories(data);
    } catch {
      setError(true);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMemories();
  }, [fetchMemories, refreshKey]);

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <SectionWrapper id={SECTION_IDS.memories}>
      <ScrollFadeIn>
        <h2 className="font-serif text-3xl md:text-5xl text-brown text-center mb-4">
          Photos &amp; Memories
        </h2>
        <p className="text-center text-brown-light mb-12 max-w-2xl mx-auto text-lg">
          Photos and stories from the people Carol touched.
        </p>
      </ScrollFadeIn>

      {isLoading && (
        <div className="text-center py-12">
          <div className="inline-block h-8 w-8 rounded-full border-2 border-gold border-t-transparent animate-spin" />
          <p className="text-brown-light mt-4">Loading memories...</p>
        </div>
      )}

      {error && (
        <div className="text-center py-12">
          <p className="text-brown-light">
            Memories are temporarily unavailable.{" "}
            <button
              onClick={fetchMemories}
              className="text-gold-dark hover:underline font-medium"
            >
              Try again
            </button>
          </p>
        </div>
      )}

      {!isLoading && !error && memories.length === 0 && (
        <div className="text-center py-12">
          <p className="text-brown-light text-lg">
            Be the first to{" "}
            <a href="#share" className="text-gold-dark hover:underline font-medium">
              share a memory
            </a>{" "}
            of Carol.
          </p>
        </div>
      )}

      {!isLoading && !error && memories.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {memories.map((memory, index) => (
            <ScrollFadeIn key={memory.id} delay={index * 60}>
              <div className="bg-cream rounded-xl border border-gold-light/40 p-5 md:p-6 h-full flex flex-col">
                {memory.photo_urls && memory.photo_urls.length > 0 && (
                  memory.photo_urls.length === 1 ? (
                    <div className="relative w-full aspect-video rounded-lg overflow-hidden mb-4">
                      <Image
                        src={memory.photo_urls[0]}
                        alt={`Photo shared by ${memory.name}`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                    </div>
                  ) : (
                    <div className={`grid gap-1.5 rounded-lg overflow-hidden mb-4 ${
                      memory.photo_urls.length === 2 ? "grid-cols-2" :
                      memory.photo_urls.length <= 4 ? "grid-cols-2" : "grid-cols-3"
                    }`}>
                      {memory.photo_urls.slice(0, 6).map((url, i) => (
                        <div key={i} className="relative aspect-square overflow-hidden">
                          <Image
                            src={url}
                            alt={`Photo ${i + 1} shared by ${memory.name}`}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 50vw, 20vw"
                          />
                          {i === 5 && memory.photo_urls.length > 6 && (
                            <div className="absolute inset-0 bg-brown/50 flex items-center justify-center">
                              <span className="text-white font-medium text-lg">
                                +{memory.photo_urls.length - 6}
                              </span>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )
                )}
                <p className="text-brown leading-relaxed flex-1">{memory.message}</p>
                <div className="mt-4 pt-4 border-t border-gold-light/30">
                  <p className="font-medium text-brown">{memory.name}</p>
                  <div className="flex items-center justify-between mt-1">
                    <span className="inline-block rounded-full bg-gold-light/50 px-2.5 py-0.5 text-xs font-medium text-brown-light">
                      {memory.relationship}
                    </span>
                    <span className="text-xs text-brown-light/50">
                      {formatDate(memory.created_at)}
                    </span>
                  </div>
                </div>
              </div>
            </ScrollFadeIn>
          ))}
        </div>
      )}
    </SectionWrapper>
  );
}
