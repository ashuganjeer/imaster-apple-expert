import { Section } from "../../ui/section";

export default function GoogleReviews() {
  return (
    <Section className="py-20">
      {/* Heading */}
      <div className="max-w-container mx-auto text-center mb-12">
        <h2 className="text-3xl font-semibold">
          Google Reviews & Location
        </h2>
        <p className="mt-2 text-muted-foreground">
          Rated 4.8★ by 127+ customers on Google
        </p>
      </div>

      {/* Content */}
      <div className="max-w-container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* LEFT: GOOGLE MAP */}
        <div className="overflow-hidden rounded-xl border">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3719.7471635047116!2d81.6392395!3d21.2448831!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a28ddf1b38b5c69%3A0x5b27b250070845b7!2sLal%20Ganga%20Shopping%20Mall!5e0!3m2!1sen!2sin!4v1700000000000"
            width="100%"
            height="420"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        {/* RIGHT: REVIEW SUMMARY WITH BACKGROUND IMAGE */}
        <div
          className="relative overflow-hidden rounded-xl border"
          style={{
            backgroundImage: "url('/shop-bg.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* DARK OVERLAY */}
          <div className="absolute inset-0 bg-black/70" />

          {/* CONTENT */}
          <div className="relative z-10 flex flex-col items-center justify-center p-10 text-center">
            <div className="text-5xl font-semibold text-white">
              4.8<span className="text-2xl align-top">★</span>
            </div>

            <p className="mt-2 text-sm text-white/80">
              Based on 127+ verified Google reviews
            </p>

            <p className="mt-4 max-w-sm text-sm text-white/70">
              I-Master – Apple Expert is a trusted iPhone & Apple device repair
              center in Raipur, known for genuine parts and expert technicians.
            </p>

            <div className="mt-6 flex flex-col sm:flex-row gap-4">
              <a
                href="https://www.google.com/search?q=I-Master+Apple+Expert+Raipur+reviews"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 font-semibold text-black hover:bg-white/90"
              >
                View Google Reviews
              </a>

              <a
                href="https://www.google.com/maps/dir//SHOP+NO+-57,+LAL+GANGA+SHOPPING+MALL,+Great+Eastern+Rd,+Raipur,+Chhattisgarh+492001"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-white/40 px-6 py-3 font-semibold text-white hover:bg-white/10"
              >
                Get Directions
              </a>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
