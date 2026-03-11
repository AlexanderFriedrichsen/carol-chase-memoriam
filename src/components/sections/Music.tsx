import { SECTION_IDS } from "@/lib/constants";
import SectionWrapper from "@/components/ui/SectionWrapper";
import ScrollFadeIn from "@/components/ui/ScrollFadeIn";

export default function Music() {
  // Replace with real Spotify playlist ID when available
  const SPOTIFY_PLAYLIST_ID = null;

  return (
    <SectionWrapper id={SECTION_IDS.music} className="bg-cream">
      <ScrollFadeIn>
        <h2 className="font-serif text-3xl md:text-5xl text-brown text-center mb-4">
          Her Soundtrack
        </h2>
        <p className="text-center text-brown-light mb-12 max-w-2xl mx-auto text-lg">
          The music that filled Carol&apos;s life — songs that made her smile, dance, and sing along.
        </p>
      </ScrollFadeIn>

      <ScrollFadeIn>
        <div className="max-w-xl mx-auto">
          {SPOTIFY_PLAYLIST_ID ? (
            <div className="rounded-xl overflow-hidden shadow-lg">
              <iframe
                src={`https://open.spotify.com/embed/playlist/${SPOTIFY_PLAYLIST_ID}?theme=0`}
                width="100%"
                height="380"
                allow="encrypted-media"
                loading="lazy"
                className="border-0"
                title="Carol's Spotify Playlist"
              />
            </div>
          ) : (
            <div className="rounded-xl bg-warm-white border-2 border-dashed border-gold-light p-12 text-center">
              <svg
                width="48"
                height="48"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="text-gold mx-auto mb-4"
              >
                <path d="M9 18V5l12-2v13" />
                <circle cx="6" cy="18" r="3" />
                <circle cx="18" cy="16" r="3" />
              </svg>
              <h3 className="font-serif text-xl text-brown mb-2">Playlist Coming Soon</h3>
              <p className="text-brown-light text-sm">
                Carol&apos;s favorite music will be available here shortly.
              </p>
            </div>
          )}

          <p className="text-center text-brown-light/60 mt-6 text-sm">
            Know a song Carol loved?{" "}
            <a href="#share" className="text-gold-dark hover:underline">
              Share it with us
            </a>
          </p>
        </div>
      </ScrollFadeIn>
    </SectionWrapper>
  );
}
