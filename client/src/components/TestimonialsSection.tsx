import { Card, CardContent } from "@/components/ui/card";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "Chapel Hill Bookkeeping transformed how we manage our finances. Their attention to detail and responsiveness have been invaluable to our small business.",
    author: "Sarah Johnson",
    business: "Local Cafe Owner",
  },
  {
    quote: "Professional, reliable, and always available when we need them. They've made tax season so much less stressful for our company.",
    author: "Michael Chen",
    business: "Retail Store Manager",
  },
  {
    quote: "The QuickBooks setup and training they provided was exactly what we needed. Now our financial records are organized and easy to understand.",
    author: "Emily Rodriguez",
    business: "Consulting Firm",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-20 md:py-24 bg-card">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground mb-4" data-testid="text-testimonials-title">
            What Our Clients Say
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-testimonials-subtitle">
            Trusted by small businesses throughout Chapel Hill
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="hover-elevate" data-testid={`card-testimonial-${index}`}>
              <CardContent className="pt-6">
                <Quote className="h-8 w-8 text-primary/30 mb-4" />
                <p className="text-foreground leading-relaxed mb-6 italic" data-testid={`text-testimonial-quote-${index}`}>
                  "{testimonial.quote}"
                </p>
                <div>
                  <p className="font-semibold text-foreground" data-testid={`text-testimonial-author-${index}`}>
                    {testimonial.author}
                  </p>
                  <p className="text-sm text-muted-foreground" data-testid={`text-testimonial-business-${index}`}>
                    {testimonial.business}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
