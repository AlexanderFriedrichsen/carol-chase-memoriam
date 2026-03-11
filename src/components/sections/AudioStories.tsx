import { SECTION_IDS } from "@/lib/constants";
import SectionWrapper from "@/components/ui/SectionWrapper";
import ScrollFadeIn from "@/components/ui/ScrollFadeIn";

export default function AudioStories() {
  return (
    <SectionWrapper id={SECTION_IDS.audioStories}>
      <ScrollFadeIn>
        <div className="max-w-2xl mx-auto">
          <div className="rounded-2xl bg-sage/10 border border-sage/20 p-8 md:p-12 text-center">
            {/* Audio waveform icon */}
            <div className="flex items-center justify-center gap-1 mb-6">
              {[3, 5, 8, 12, 8, 5, 3, 5, 8, 6, 4, 7, 10, 7, 4].map((h, i) => (
                <div
                  key={i}
                  className="w-1 rounded-full bg-sage/50"
                  style={{ height: `${h * 3}px` }}
                />
              ))}
            </div>

            <h2 className="font-serif text-3xl md:text-4xl text-brown mb-4">
              Recorded Memories
            </h2>
            <p className="text-brown-light text-lg mb-2">
              Coming soon &mdash; recorded stories and memories from Carol&apos;s family and friends.
            </p>
            <p className="text-brown-light/60 text-sm">
              We&apos;re gathering audio interviews to preserve Carol&apos;s voice and the voices of those who love her.
            </p>
          </div>
        </div>
      </ScrollFadeIn>
    </SectionWrapper>
  );
}
