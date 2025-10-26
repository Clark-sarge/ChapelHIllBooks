import { Phone, FileCheck, Headphones, Smile } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Phone,
    title: "Free Consultation",
    description: "Reach out to discuss your bookkeeping needs. We'll learn about your business and answer all your questions.",
  },
  {
    number: "02",
    icon: FileCheck,
    title: "Customized Plan",
    description: "We create a tailored bookkeeping solution designed specifically for your business requirements and goals.",
  },
  {
    number: "03",
    icon: Headphones,
    title: "Ongoing Support",
    description: "Receive consistent, reliable bookkeeping services with regular reports and responsive communication.",
  },
  {
    number: "04",
    icon: Smile,
    title: "Peace of Mind",
    description: "Focus on what you do best while we handle your books with accuracy and professionalism.",
  },
];

export default function ProcessSection() {
  return (
    <section className="py-20 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground mb-4" data-testid="text-process-title">
            How It Works
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-process-subtitle">
            Getting started with professional bookkeeping is simple and straightforward
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="relative" data-testid={`step-${index}`}>
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                  <div className="text-4xl font-bold text-primary/20 mb-2" data-testid={`text-step-number-${index}`}>
                    {step.number}
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3" data-testid={`text-step-title-${index}`}>
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed" data-testid={`text-step-description-${index}`}>
                    {step.description}
                  </p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-[calc(100%)] w-full h-0.5 bg-primary/20" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
