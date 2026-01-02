import { Section } from "../../ui/section";

export default function FAQ() {
  const faqs = [
    {
      q: "How long does iPhone repair take?",
      a: "Most repairs like display, battery, or charging issues are completed the same day.",
    },
    {
      q: "Will my data be safe during repair?",
      a: "Yes. Customer data privacy is strictly maintained. We never access personal data.",
    },
    {
      q: "Do you use genuine spare parts?",
      a: "We use genuine or premium-grade parts depending on customer preference.",
    },
    {
      q: "Do you repair Android phones too?",
      a: "Yes. We repair Samsung, OnePlus, Xiaomi and all major Android brands.",
    },
    {
      q: "Is there any warranty on repairs?",
      a: "Yes. Warranty is provided based on the type of repair and part used.",
    },
  ];

  return (
    <Section className="py-24">
      <div className="max-w-container mx-auto max-w-3xl">
        <h2 className="text-3xl font-semibold text-center">
          Frequently Asked Questions
        </h2>

        <div className="mt-10 space-y-6">
          {faqs.map((item, i) => (
            <div key={i} className="border-b border-border/40 pb-4">
              <h4 className="font-medium">{item.q}</h4>
              <p className="mt-2 text-muted-foreground">{item.a}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
