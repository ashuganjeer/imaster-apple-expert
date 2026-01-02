import { type VariantProps } from "class-variance-authority"
import { ReactNode } from "react"

import { cn } from "@/lib/utils"

import { Badge } from "../../ui/badge"
import { Button, buttonVariants } from "../../ui/button"
import { Section } from "../../ui/section"

interface HeroButtonProps {
  href: string
  text: string
  variant?: VariantProps<typeof buttonVariants>["variant"]
  icon?: ReactNode
  iconRight?: ReactNode
}

interface HeroProps {
  title?: string
  description?: string
  badge?: ReactNode | false
  buttons?: HeroButtonProps[] | false
  className?: string
}

export default function Hero({
  title = "I-Master – Apple Expert",
  description =
    "Trusted iPhone & Apple device repair center in Raipur. ⭐ 4.8 Google rated with 127+ reviews. Genuine parts. Expert technicians.",
  badge = (
    <Badge variant="outline" className="animate-appear bg-black/60 text-white border-white/20">
      ⭐ 4.8 Google Rated · Raipur
    </Badge>
  ),
  buttons = [
    {
      href: "tel:+919329698674",
      text: "Call Now",
      variant: "default",
    },
    {
      href: "https://wa.me/919329698674",
      text: "WhatsApp Us",
      variant: "glow",
    },
  ],
  className,
}: HeroProps) {
  return (
    <Section
      className={cn(
        "relative overflow-hidden pb-0 sm:pb-0 md:pb-0",
        className,
      )}
    >
      {/* BACKGROUND IMAGE */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/hero-bg.jpg')" }}
      />

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/70" />

      <div className="relative z-10 max-w-container mx-auto flex flex-col gap-12 pt-24 sm:gap-24">
        <div className="flex flex-col items-center gap-6 text-center sm:gap-12 text-white">
          {badge !== false && badge}

          <h1 className="animate-appear text-4xl font-semibold leading-tight text-balance sm:text-6xl md:text-7xl">
            {title}
          </h1>

          <p className="animate-appear max-w-[760px] font-medium text-white/80 text-balance opacity-0 delay-100 sm:text-xl">
            {description}
          </p>

          {buttons !== false && buttons.length > 0 && (
            <div className="animate-appear flex justify-center gap-4 opacity-0 delay-300">
              {buttons.map((button, index) => (
                <Button
                  key={index}
                  variant={button.variant || "default"}
                  size="lg"
                  asChild
                >
                  <a href={button.href}>{button.text}</a>
                </Button>
              ))}
            </div>
          )}
        </div>
      </div>
    </Section>
  )
}
