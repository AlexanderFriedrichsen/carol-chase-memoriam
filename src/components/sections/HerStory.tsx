import { SECTION_IDS, TIMELINE_EVENTS } from "@/lib/constants";
import SectionWrapper from "@/components/ui/SectionWrapper";
import ScrollFadeIn from "@/components/ui/ScrollFadeIn";
import TimelineItem from "@/components/ui/TimelineItem";

export default function HerStory() {
  return (
    <SectionWrapper id={SECTION_IDS.herStory} className="bg-cream">
      <ScrollFadeIn>
        <h2 className="font-serif text-3xl md:text-5xl text-brown text-center mb-4">
          Her Story
        </h2>
        <p className="text-center text-brown-light mb-12 max-w-2xl mx-auto text-lg">
          The chapters of a life lived with energy, love, and fierce independence.
        </p>
      </ScrollFadeIn>

      <div className="max-w-2xl mx-auto">
        {TIMELINE_EVENTS.map((event, index) => (
          <ScrollFadeIn key={event.year + event.title} delay={index * 80}>
            <TimelineItem
              event={event}
              isLast={index === TIMELINE_EVENTS.length - 1}
            />
          </ScrollFadeIn>
        ))}
      </div>
    </SectionWrapper>
  );
}
