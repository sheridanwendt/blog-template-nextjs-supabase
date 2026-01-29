import { Podcast as PodcastIcon } from "lucide-react";
import {
  SiSpotify,
  SiApplepodcasts,
  SiPocketcasts,
  SiAmazonmusic,
  SiYoutube,
  SiPodcastaddict,
  SiPlayerfm,
  SiPandora,
  SiCastbox,
  SiOvercast,
  SiCastro,
  SiIheartradio,
} from "react-icons/si";
import { FaDeezer } from "react-icons/fa6";

// Custom icons for platforms without react-icons
const GoodPodsIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
  </svg>
);

const MetacastIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
  </svg>
);

const podcastPlatforms = [
  { name: "YouTube", icon: SiYoutube, href: "https://www.youtube.com/@AdvantageLabsAI/podcasts" },
  { name: "Spotify", icon: SiSpotify, href: "https://open.spotify.com/show/4fO1KlrKjQUzDpBTUSAZxA" },
  { name: "Apple Podcasts", icon: SiApplepodcasts, href: "https://podcasts.apple.com/us/podcast/answer-engines/id1800362697" },
  { name: "Amazon Music", icon: SiAmazonmusic, href: "https://music.amazon.com/podcasts/69a14eab-61dd-44a9-acb4-8cfc1cd21b86" },
  { name: "Pandora", icon: SiPandora, href: "https://www.pandora.com/podcast/answer-engines-how-brands-build-the-ai-advantage/PC:1001113325" },
  { name: "iHeart Radio", icon: SiIheartradio, href: "https://www.iheart.com/podcast/1333-answer-engines-how-brands-319154918/" },
  { name: "Castbox", icon: SiCastbox, href: "https://castbox.fm/channel/id6339612" },
  { name: "Podcast Addict", icon: SiPodcastaddict, href: "https://podcastaddict.com/podcast/answer-engines-how-brands-build-the-ai-advantage/6720666" },
  { name: "Overcast", icon: SiOvercast, href: "https://overcast.fm/itunes1800362697" },
  { name: "Pocket Casts", icon: SiPocketcasts, href: "https://pca.st/q6v28llx" },
  { name: "Player.fm", icon: SiPlayerfm, href: "https://player.fm/series/series-3713382" },
  { name: "Castro", icon: SiCastro, href: "https://castro.fm/itunes/1800362697" },
  { name: "Good Pods", icon: GoodPodsIcon, href: "https://goodpods.com/podcasts/answer-engines-how-brands-build-the-ai-advantage" },
  { name: "Metacast", icon: MetacastIcon, href: "https://metacast.app/podcasts/answer-engines" },
  { name: "Deezer", icon: FaDeezer, href: "https://www.deezer.com/show/answer-engines" },
];

export default function Podcast() {
  return (
    <section className="relative py-24 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Machine-readable heading (SEO / A11y) */}
        <h2 className="sr-only">
          Answer Engines: How Brands Build the AI Advantage
        </h2>

        {/* Section intro_toggle */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 justify-center mb-2">
            <PodcastIcon className="w-6 h-6 text-brand-primary" />
            <p className="text-sm text-cyan-400 uppercase tracking-wider">
              Latest Episodes
            </p>
          </div>
        </div>

        {/* Media: video on desktop, image on mobile */}
        <div className="mb-10 rounded-2xl overflow-hidden">
          <video
            src="https://storage.googleapis.com/msgsndr/akGNw8rBsqflOlqm8EkB/media/6976edda29dcf5c3096c5ea6.mp4"
            poster="https://assets.cdn.filesafe.space/akGNw8rBsqflOlqm8EkB/media/6976efe7c1fa0c5c4fad78ea.png"
            autoPlay
            loop
            muted
            playsInline
            className="w-full rounded-2xl hidden lg:block"
          />
          <img
            src="https://assets.cdn.filesafe.space/akGNw8rBsqflOlqm8EkB/media/6976efe7c1fa0c5c4fad78ea.png"
            alt="Answer Engines Podcast"
            className="w-full rounded-2xl block lg:hidden"
          />
        </div>

        {/* Context copy */}
        <div className="text-center mb-10">
          <p className="text-lg text-gray-300 max-w-3xl mx-auto mb-2">
            Our podcast <strong>Answer Engines</strong> dives into how founders,
            operators, and AI leaders are leveraging AI, search, and answer
            engines to grow their brands and gain a competitive advantage.
          </p>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Here are the latest episodes for you to explore:
          </p>
        </div>

        {/* Platform icons */}
        <div className="mb-8 flex flex-wrap justify-center gap-3 sm:gap-5 py-2 overflow-visible">
          {podcastPlatforms.map(({ name, icon: Icon, href }) => (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={name}
              className="text-gray-400 hover:text-white hover:scale-110 hover:drop-shadow-[0_0_12px_rgba(0,255,255,0.6)] transition-all duration-200"
            >
              <Icon className="w-6 h-6 sm:w-7 sm:h-7" />
            </a>
          ))}
        </div>

        {/* Podcast embed */}
        <div className="relative p-8 bg-linear-to-br from-brand-primary/10 to-transparent backdrop-blur-md rounded-2xl border border-brand-primary/30 glow-cyan hover:border-brand-primary/50 transition-all duration-300">
          <iframe
            src="https://share.transistor.fm/e/answer-engines/playlist"
            width="100%"
            height="390"
            frameBorder="0"
            scrolling="no"
            seamless
            className="rounded-lg"
            title="Answer Engines Podcast Episodes"
          />
        </div>
      </div>

      {/* SEO / AEO: Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "PodcastSeries",
            name: "Answer Engines: How Brands Build the AI Advantage",
            description:
              "A podcast exploring AI, answer engines, SEO, and how brands build competitive advantage in the age of LLMs.",
            publisher: {
              "@type": "Organization",
              name: "Advantage Labs",
            },
          }),
        }}
      />
    </section>
  );
}
