import Image from "next/image";
import { CAROL_BIO, SECTION_IDS } from "@/lib/constants";

export default function Hero() {
  return (
    <section
      id={SECTION_IDS.hero}
      className="relative flex min-h-screen flex-col items-center justify-center px-4 text-center"
      style={{
        background: "linear-gradient(180deg, #D4A574 0%, #F5E6CC 40%, #FFF9F0 70%, #FAF8F5 100%)",
      }}
    >
      <div className="max-w-3xl">
        <p className="mb-4 text-sm font-medium uppercase tracking-[0.25em] text-brown-light/70">
          A Celebration of Life
        </p>

        <div className="mx-auto mb-6 h-48 w-48 md:h-64 md:w-64 overflow-hidden rounded-full border-4 border-white/60 shadow-lg">
          <Image
            src="/carol-hero.jpeg"
            alt="Carol Chase"
            width={256}
            height={256}
            className="h-full w-full object-cover"
            priority
          />
        </div>

        <h1 className="font-serif text-5xl leading-tight md:text-7xl md:leading-tight text-brown">
          {CAROL_BIO.displayName}
        </h1>
        <p className="mt-4 font-serif text-lg md:text-xl text-brown-light">
          {CAROL_BIO.birthDate} &mdash; {CAROL_BIO.birthPlace}
        </p>
        <p className="mt-6 font-serif text-2xl italic md:text-3xl text-brown/80">
          &ldquo;{CAROL_BIO.tagline}&rdquo;
        </p>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 animate-bounce">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="text-brown/40"
        >
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </div>
    </section>
  );
}
