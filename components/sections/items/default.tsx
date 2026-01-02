import {
  Smartphone,
  BatteryCharging,
  Droplets,
  Usb,
  Cpu,
  Tablet,
  Laptop,
  Camera,
  Speaker,
} from "lucide-react";
import { ReactNode } from "react";
import Image from "next/image";

import {
  Item,
  ItemDescription,
  ItemIcon,
  ItemTitle,
} from "../../ui/item";
import { Section } from "../../ui/section";

interface ItemProps {
  title: string;
  description: string;
  icon: ReactNode;
}

interface ItemsProps {
  title?: string;
  items?: ItemProps[] | false;
  className?: string;
}

export default function Items({
  title = "Premium Repair Services – Apple to Samsung",
  items = [
    {
      title: "iPhone Repair (All Models)",
      description:
        "Screen replacement, battery change, charging issues, camera repair and software fixes for all iPhone models.",
      icon: <Smartphone className="size-5 stroke-1" />,
    },
    {
      title: "Samsung Repair (Flagship & Fold)",
      description:
        "Expert repair for Samsung Galaxy, Note, S-Series and Fold devices including display and motherboard issues.",
      icon: <Smartphone className="size-5 stroke-1" />,
    },
    {
      title: "Battery Replacement",
      description:
        "Original-quality battery replacement for iPhone, Samsung and other premium smartphones.",
      icon: <BatteryCharging className="size-5 stroke-1" />,
    },
    {
      title: "Charging Port & Connectivity",
      description:
        "Charging port, network, Wi-Fi, Bluetooth and signal related repairs done precisely.",
      icon: <Usb className="size-5 stroke-1" />,
    },
    {
      title: "Water Damage Recovery",
      description:
        "Advanced liquid damage treatment and internal component-level restoration.",
      icon: <Droplets className="size-5 stroke-1" />,
    },
    {
      title: "Motherboard / IC Repair",
      description:
        "Professional chip-level and logic board repairs for dead phones and boot issues.",
      icon: <Cpu className="size-5 stroke-1" />,
    },
    {
      title: "Camera & Face ID Repair",
      description:
        "Front and rear camera repair, Face ID, sensor and biometric issue fixing.",
      icon: <Camera className="size-5 stroke-1" />,
    },
    {
      title: "Speaker & Microphone Repair",
      description:
        "Audio issues including speaker distortion, mic failure and call sound problems.",
      icon: <Speaker className="size-5 stroke-1" />,
    },
    {
      title: "iPad Repair",
      description:
        "iPad screen, battery, charging and software repair for all iPad models.",
      icon: <Tablet className="size-5 stroke-1" />,
    },
    {
      title: "MacBook Repair",
      description:
        "MacBook display, keyboard, battery, SSD and motherboard repair services.",
      icon: <Laptop className="size-5 stroke-1" />,
    },
    {
      title: "Android Phone Repair",
      description:
        "Repair services for premium Android brands including OnePlus, Xiaomi and more.",
      icon: <Smartphone className="size-5 stroke-1" />,
    },
    {
      title: "One-Stop Solution for All Fixes",
      description:
        "From hardware to software — premium diagnostics and complete repair under one roof.",
      icon: <Cpu className="size-5 stroke-1" />,
    },
  ],
  className,
}: ItemsProps) {
  return (
    <Section className={`relative overflow-hidden ${className ?? ""}`}>
      {/* Background Image */}
      <Image
        src="/og1.jpg"
        alt="Mobile repair services background"
        fill
        priority
        className="object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/80" />

      {/* Content */}
      <div className="relative z-10">
        <div className="max-w-container mx-auto flex flex-col items-center gap-6 sm:gap-20 text-white">
          <h2 className="max-w-[720px] text-center text-3xl font-semibold sm:text-5xl">
            {title}
          </h2>

          {items !== false && items.length > 0 && (
            <div className="grid auto-rows-fr grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
              {items.map((item, index) => (
                <Item
                  key={index}
                  className="bg-white/5 backdrop-blur-sm border border-white/10"
                >
                  <ItemTitle className="flex items-center gap-2 text-white">
                    <ItemIcon>{item.icon}</ItemIcon>
                    {item.title}
                  </ItemTitle>
                  <ItemDescription className="text-white/80">
                    {item.description}
                  </ItemDescription>
                </Item>
              ))}
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}
