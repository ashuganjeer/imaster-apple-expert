import { Section } from "../../ui/section";
import { Button } from "../../ui/button";

export default function ServicePricing() {
  const services = [
    {
      title: "iPhone Display Replacement",
      price: "₹2,500 – ₹18,000",
      note: "Depends on model",
    },
    {
      title: "Battery Replacement",
      price: "₹1,500 – ₹6,000",
      note: "Improves backup & health",
    },
    {
      title: "Charging / Mic Issue",
      price: "₹800 – ₹3,500",
      note: "Fast same-day repair",
    },
    {
      title: "Motherboard Repair",
      price: "Starts from ₹2,000",
      note: "Expert level service",
    },
  ];

  return (
    <Section className="py-24">
      <div className="max-w-container mx-auto">
        <h2 className="text-3xl font-semibold text-center">
          Repair Services & Pricing
        </h2>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <div
              key={i}
              className="rounded-xl border border-border/40 p-6 text-center"
            >
              <h3 className="font-medium">{s.title}</h3>
              <p className="mt-2 text-2xl font-semibold">{s.price}</p>
              <p className="mt-1 text-sm text-muted-foreground">{s.note}</p>

              <Button asChild className="mt-4 w-full">
                <a
                  href={`https://wa.me/9329698674?text=I want ${s.title}`}
                  target="_blank"
                >
                  Enquire
                </a>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
