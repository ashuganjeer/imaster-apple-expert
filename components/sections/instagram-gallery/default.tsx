import { Instagram } from "lucide-react";
import { Section } from "../../ui/section";
import { Button } from "../../ui/button";

export default function InstagramGallery() {
  const posts = [
    "https://www.instagram.com/p/C0HUm--R05B/embed",
    "https://www.instagram.com/p/Cz5WvTAPjkd/embed",
    "https://www.instagram.com/p/CzrATNBvYNa/embed",
    "https://www.instagram.com/p/CzOJCf7thR1/embed",
  ];

  return (
    <Section className="py-24">
      {/* Heading */}
      <div className="max-w-container mx-auto text-center mb-12">
        <h2 className="text-3xl font-semibold">
          Recent Repair Work
        </h2>
        <p className="mt-2 text-muted-foreground">
          Latest repairs and customer devices from our Raipur workshop
        </p>
      </div>

      {/* Instagram Posts Grid */}
      <div className="max-w-container mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {posts.map((url) => (
          <iframe
            key={url}
            src={url}
            className="w-full h-[420px] rounded-xl border bg-background"
            loading="lazy"
            allow="encrypted-media"
          />
        ))}
      </div>

      {/* Instagram Follow CTA */}
      <div className="mt-12 flex flex-col items-center gap-3 text-center">
        <Button
          asChild
          size="lg"
          variant="outline"
          className="
            gap-2 rounded-full
            border-white/20
            bg-white/5
            backdrop-blur
            hover:bg-white/10
            transition-all
          "
        >
          <a
            href="https://www.instagram.com/imaster_raipur/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow I-Master Apple Expert on Instagram"
          >
            <Instagram className="size-5 text-pink-500" />
            Follow @imaster_raipur
          </a>
        </Button>

        <p className="text-xs text-muted-foreground">
          View more real repair work on Instagram
        </p>
      </div>
    </Section>
  );
}
