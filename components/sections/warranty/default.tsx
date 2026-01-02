import { ShieldCheck } from "lucide-react";
import { Section } from "../../ui/section";

export default function Warranty() {
  return (
    <Section className="py-24 bg-background/40">
      <div className="max-w-container mx-auto max-w-3xl text-center">
        <ShieldCheck className="mx-auto size-10 text-green-500" />

        <h2 className="mt-4 text-3xl font-semibold">
          Repair Warranty Policy
        </h2>

        <p className="mt-4 text-muted-foreground">
          All repairs at I-Master are covered under warranty based on
          the part and service type. Warranty details are clearly
          explained before repair.
        </p>

        <ul className="mt-8 space-y-3 text-left text-sm text-muted-foreground">
          <li>• Display & battery repairs include limited warranty</li>
          <li>• Motherboard repairs covered based on issue type</li>
          <li>• No warranty on physical or liquid damage after repair</li>
          <li>• Warranty valid only with original repair invoice</li>
        </ul>
      </div>
    </Section>
  );
}
