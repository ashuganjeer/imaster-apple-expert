import { Section } from "../../ui/section";

interface StatItemProps {
  label?: string;
  value: string | number;
  suffix?: string;
  description?: string;
}

interface StatsProps {
  items?: StatItemProps[] | false;
  className?: string;
}

export default function Stats({
  items = [
    {
      label: "trusted by",
      value: "5,000",
      suffix: "+",
      description: "devices repaired successfully",
    },
    {
      label: "google rating",
      value: "4.8",
      suffix: "★",
      description: "average customer satisfaction",
    },
    {
      label: "experience",
      value: "8",
      suffix: "+ yrs",
      description: "in premium device repairs",
    },
    {
      label: "verified reviews",
      value: "127",
      suffix: "+",
      description: "authentic Google reviews",
    },
  ],
  className,
}: StatsProps) {
  return (
    <Section className={className}>
      <div className="container mx-auto max-w-[960px]">
        {items !== false && items.length > 0 && (
          <div className="grid grid-cols-2 gap-12 sm:grid-cols-4">
            {items.map((item, index) => (
              <div
                key={index}
                className="flex flex-col items-start gap-3"
              >
                {item.label && (
                  <div className="text-muted-foreground text-xs font-semibold uppercase tracking-wider">
                    {item.label}
                  </div>
                )}

                <div className="flex items-baseline gap-2">
                  <div className="from-foreground to-foreground dark:to-brand bg-linear-to-r bg-clip-text text-4xl font-medium text-transparent sm:text-5xl md:text-6xl">
                    {item.value}
                  </div>
                  {item.suffix && (
                    <div className="text-brand text-2xl font-semibold">
                      {item.suffix}
                    </div>
                  )}
                </div>

                {item.description && (
                  <div className="text-muted-foreground text-sm">
                    {item.description}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </Section>
  );
}
