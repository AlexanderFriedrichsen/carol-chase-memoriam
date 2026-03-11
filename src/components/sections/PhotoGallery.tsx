import { SECTION_IDS } from "@/lib/constants";
import SectionWrapper from "@/components/ui/SectionWrapper";
import ScrollFadeIn from "@/components/ui/ScrollFadeIn";

const PLACEHOLDER_PHOTOS = [
  { id: 1, span: "row-span-2", label: "Burlington, VT" },
  { id: 2, span: "", label: "UVM Days" },
  { id: 3, span: "", label: "Teaching Years" },
  { id: 4, span: "row-span-2", label: "Family Time" },
  { id: 5, span: "", label: "Christmas Party" },
  { id: 6, span: "", label: "On the Tennis Court" },
  { id: 7, span: "row-span-2", label: "The Energizer Bunny" },
  { id: 8, span: "", label: "Golf Day" },
  { id: 9, span: "", label: "With the Kids" },
  { id: 10, span: "row-span-2", label: "Traveling" },
  { id: 11, span: "", label: "The Crossword Queen" },
  { id: 12, span: "", label: "Living in Full Color" },
];

export default function PhotoGallery() {
  return (
    <SectionWrapper id={SECTION_IDS.photos}>
      <ScrollFadeIn>
        <h2 className="font-serif text-3xl md:text-5xl text-brown text-center mb-4">
          Moments in Time
        </h2>
        <p className="text-center text-brown-light mb-12 max-w-2xl mx-auto text-lg">
          A collection of memories, captured in photos across the years.
        </p>
      </ScrollFadeIn>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4 auto-rows-[140px] md:auto-rows-[180px]">
        {PLACEHOLDER_PHOTOS.map((photo, index) => (
          <ScrollFadeIn key={photo.id} delay={index * 50}>
            <div
              className={`${photo.span} h-full rounded-xl overflow-hidden relative group cursor-pointer`}
              style={{
                background: `linear-gradient(135deg, ${
                  index % 3 === 0
                    ? "#F5E6CC, #D4A574"
                    : index % 3 === 1
                    ? "#A8C49A, #87A878"
                    : "#D4A0A6, #C4878E"
                })`,
              }}
            >
              <div className="absolute inset-0 flex flex-col items-center justify-center p-3 text-center transition-opacity group-hover:opacity-80">
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="text-white/60 mb-2"
                >
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <path d="M21 15l-5-5L5 21" />
                </svg>
                <span className="text-xs md:text-sm font-medium text-white/80">
                  {photo.label}
                </span>
              </div>
            </div>
          </ScrollFadeIn>
        ))}
      </div>

      <ScrollFadeIn>
        <p className="text-center text-brown-light/60 mt-8 text-sm italic">
          Real photos coming soon &mdash; have some to share?{" "}
          <a href="#share" className="text-gold-dark hover:underline">
            Upload them below
          </a>
        </p>
      </ScrollFadeIn>
    </SectionWrapper>
  );
}
