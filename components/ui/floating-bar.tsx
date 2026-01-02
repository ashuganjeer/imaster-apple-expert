"use client";

import { Phone, MapPin } from "lucide-react";

export default function FloatingBar() {
  const phoneNumber = "9329698674";
  const whatsappLink = "https://wa.me/919329698674";
  const mapsLink =
    "https://www.google.com/maps/dir//SHOP+NO+-57,+LAL+GANGA+SHOPPING+MALL,+Great+Eastern+Rd,+Raipur,+Chhattisgarh+492001";

  return (
    <div className="fixed bottom-4 left-1/2 z-[9999] w-[95%] max-w-md -translate-x-1/2 rounded-full border border-white/10 bg-black/80 backdrop-blur-xl shadow-2xl md:hidden">
      <div className="flex items-center justify-between gap-2 p-2">

        {/* Call */}
        <a
          href={`tel:${phoneNumber}`}
          className="flex flex-1 items-center justify-center gap-2 rounded-full bg-white px-4 py-3 text-sm font-semibold text-black transition hover:bg-white/90"
        >
          <Phone className="size-4" />
          Call
        </a>

        {/* WhatsApp */}
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1 items-center justify-center gap-2 rounded-full bg-green-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-green-600"
        >
          WhatsApp
        </a>

        {/* Directions */}
        <a
          href={mapsLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20"
          aria-label="Get Directions"
        >
          <MapPin className="size-5" />
        </a>

      </div>
    </div>
  );
}
