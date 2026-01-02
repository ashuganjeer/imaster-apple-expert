"use client";

import { MessageCircle } from "lucide-react";

export default function MobileWhatsApp() {
  return (
    <a
      href="https://wa.me/9329698674"
      target="_blank"
      rel="noopener noreferrer"
      className="
        fixed bottom-4 right-4 z-50
        flex items-center gap-2
        rounded-full bg-green-500 px-5 py-3
        text-white shadow-lg
        hover:bg-green-600
        md:hidden
      "
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="size-5" />
      WhatsApp
    </a>
  );
}
