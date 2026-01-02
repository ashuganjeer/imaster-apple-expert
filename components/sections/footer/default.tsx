import { cn } from "@/lib/utils";
import { Footer, FooterBottom } from "../../ui/footer";
import { ModeToggle } from "../../ui/mode-toggle";

export default function FooterSection({
  className,
}: {
  className?: string;
}) {
  return (
    <footer className={cn("bg-background w-full", className)}>
      <Footer>
        {/* SAME WIDTH AS SERVICE PRICING */}
        <div className="max-w-container mx-auto py-24 px-4">
          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4 text-center">
            {/* BRAND */}
            <div>
              <h3 className="text-lg font-semibold">
                I-Master – Apple Expert
              </h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                Premium Apple & flagship device repair center in Raipur.
                Professional diagnostics, genuine parts, and warranty-backed service.
              </p>
            </div>

            {/* SERVICES */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider">
                Services
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                <li>iPhone Repair</li>
                <li>MacBook & Apple Devices</li>
                <li>Samsung Flagship Repair</li>
                <li>Premium Android Repair</li>
              </ul>
            </div>

            {/* CONTACT */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider">
                Contact
              </h3>
              <div className="mt-3 space-y-2 text-sm text-muted-foreground">
                <p>Lal Ganga Shopping Mall, Raipur</p>

                <a
                  href="tel:+919329698674"
                  className="block hover:text-white"
                >
                  +91 93296 98674
                </a>

                <a
                  href="https://wa.me/919329698674"
                  className="block hover:text-white"
                >
                  WhatsApp Support
                </a>
              </div>
            </div>

            {/* TRUST */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider">
                Trust
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                <li>4.8 ⭐Google Rating</li>
                <li>8+ Years Experience</li>
                <li>5,000+ Devices Repaired</li>
                <li>Warranty on Repairs</li>
              </ul>
            </div>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <FooterBottom className="border-t border-border/40">
          <div className="max-w-container mx-auto px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-muted-foreground">
            <span>
              © {new Date().getFullYear()} I-Master – Apple Expert. All rights reserved.
            </span>

            <span className="text-white/40">
              Website crafted by{" "}
              <span className="text-white/60">The Repairs</span> · Ashu Ganjeer
            </span>

            <div className="flex items-center gap-4">
              <a href="/privacy-policy">Privacy Policy</a>
              <a href="/terms">Terms of Service</a>
              <ModeToggle />
            </div>
          </div>
        </FooterBottom>
      </Footer>
    </footer>
  );
}
