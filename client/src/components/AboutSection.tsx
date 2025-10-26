import { Card } from "@/components/ui/card";
import aboutImage from "@assets/stock_images/professional_busines_52f211cc.jpg";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground mb-6" data-testid="text-about-title">
              About Chapel Hill Bookkeeping
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p data-testid="text-about-p1">
                Based in northcentral Pennsylvania with years of experience serving small businesses across the United States, we understand the challenges you face in managing your finances while running your business.
              </p>
              <p data-testid="text-about-p2">
                Our mission is simple: provide accurate, reliable bookkeeping services that give you peace of mind and the financial clarity you need to make informed business decisions.
              </p>
              <p data-testid="text-about-p3">
                As QuickBooks certified professionals, we stay current with the latest accounting software and best practices. We're not just about numbers—we're about building relationships and helping businesses thrive nationwide.
              </p>
              <p data-testid="text-about-p4">
                Whether you're just starting out or looking to streamline your existing bookkeeping processes, we're here to provide personalized support tailored to your unique needs, no matter where your business is located.
              </p>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <Card className="overflow-hidden">
              <img
                src={aboutImage}
                alt="Professional bookkeeper"
                className="w-full h-auto object-cover"
                data-testid="img-about"
              />
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
