import { CheckCircle, Heart, Clock, Award, Users, MapPin } from "lucide-react";

const benefits = [
  {
    icon: MapPin,
    title: "Small Business Expertise",
    description: "We understand the unique needs of small businesses across the United States. Our expertise means personalized service tailored to your specific business requirements.",
  },
  {
    icon: Award,
    title: "Certified & Experienced",
    description: "Years of professional bookkeeping experience with QuickBooks certification. Trust your finances to qualified experts who stay current with best practices.",
  },
  {
    icon: Heart,
    title: "Personalized Service",
    description: "You're not just a number to us. We take time to understand your business and provide customized solutions that work for your specific needs.",
  },
  {
    icon: Clock,
    title: "Fast Turnaround",
    description: "Timely, accurate financial reports when you need them. We respect your time and ensure your books are always current and accessible.",
  },
];

export default function WhyChooseSection() {
  return (
    <section className="py-20 md:py-24 bg-card">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground mb-4" data-testid="text-why-title">
            Why Choose Chapel Hill Bookkeeping
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-why-subtitle">
            Trusted by businesses nationwide for reliable, professional bookkeeping services
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div key={index} className="flex gap-6" data-testid={`benefit-${index}`}>
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 rounded-md bg-primary/10 flex items-center justify-center">
                    <Icon className="h-7 w-7 text-primary" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl md:text-2xl font-semibold text-foreground mb-3" data-testid={`text-benefit-title-${index}`}>
                    {benefit.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed" data-testid={`text-benefit-description-${index}`}>
                    {benefit.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
