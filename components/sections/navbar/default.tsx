import Link from "next/link"
import { Menu, PhoneCall, MapPin, MessageCircle } from "lucide-react"

import { Button } from "../../ui/button"
import {
  Navbar as NavbarComponent,
  NavbarLeft,
  NavbarRight,
} from "../../ui/navbar"
import { Sheet, SheetContent, SheetTrigger } from "../../ui/sheet"

const WHATSAPP_NUMBER = "919329698674"
const MAPS_LINK =
  "https://www.google.com/maps/dir//SHOP+NO+-57,+LAL+GANGA+SHOPPING+MALL,+Great+Eastern+Rd,+Raipur,+Chhattisgarh+492001"

export default function Navbar() {
  return (
    <header className="fixed top-0 z-50 w-full bg-black/75 backdrop-blur-md">
      <div className="max-w-container mx-auto px-6">
        <NavbarComponent className="h-16">
          {/* LEFT: BRAND */}
          <NavbarLeft>
            <Link
              href="/"
              className="text-lg font-semibold text-white tracking-wide"
            >
              I-Master <span className="text-white/60">Apple Expert</span>
            </Link>
          </NavbarLeft>

          {/* RIGHT: ACTIONS */}
          <NavbarRight className="flex items-center gap-3">
            {/* Location */}
            <a
              href={MAPS_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center gap-1 rounded-full border border-white/20 px-3 py-2 text-sm text-white/80 hover:text-white"
            >
              <MapPin className="h-4 w-4" />
              Get Directions
            </a>

            {/* Call */}
            <a
              href="tel:+919329698674"
              className="hidden md:flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-black hover:bg-white/90"
            >
              <PhoneCall className="h-4 w-4" />
              Call
            </a>

            {/* WhatsApp */}
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center gap-2 rounded-full bg-green-500 px-4 py-2 text-sm font-semibold text-white hover:bg-green-600"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>

            {/* MOBILE MENU */}
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="md:hidden text-white"
                >
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>

              <SheetContent side="right" className="bg-black text-white">
                <nav className="flex flex-col gap-6 text-lg font-medium">
                  <Link href="/" className="text-xl font-semibold">
                    I-Master <span className="text-white/60">Apple Expert</span>
                  </Link>

                  <a href="tel:+919329698674" className="flex items-center gap-2">
                    <PhoneCall className="h-4 w-4" />
                    Call: 93296 98674
                  </a>

                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp Us
                  </a>

                  <a
                    href={MAPS_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2"
                  >
                    <MapPin className="h-4 w-4" />
                    Get Directions
                  </a>

                  <span className="text-sm text-white/60">
                    Lal Ganga Shopping Mall, Raipur
                  </span>
                </nav>
              </SheetContent>
            </Sheet>
          </NavbarRight>
        </NavbarComponent>
      </div>
    </header>
  )
}
