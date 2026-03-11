import { TimelineEvent } from "@/types";

interface TimelineItemProps {
  event: TimelineEvent;
  isLast?: boolean;
}

export default function TimelineItem({ event, isLast = false }: TimelineItemProps) {
  return (
    <div className="flex gap-4 md:gap-6">
      {/* Timeline line and dot */}
      <div className="flex flex-col items-center">
        <div className="h-4 w-4 rounded-full bg-gold shrink-0 mt-1" />
        {!isLast && <div className="w-0.5 flex-1 bg-gold-light" />}
      </div>

      {/* Content */}
      <div className={`pb-8 ${isLast ? "" : "pb-10"}`}>
        <span className="inline-block rounded-full bg-gold-light px-3 py-1 text-sm font-medium text-brown-light mb-2">
          {event.year}
        </span>
        <h3 className="font-serif text-xl md:text-2xl text-brown mb-2">{event.title}</h3>
        <p className="text-brown-light leading-relaxed">{event.description}</p>
      </div>
    </div>
  );
}
