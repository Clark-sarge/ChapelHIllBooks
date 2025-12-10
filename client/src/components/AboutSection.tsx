import profileImage from "@assets/image0_1762305238964.png";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground mb-12 text-center" data-testid="text-about-title">
          About Chapel Hill Bookkeeping
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p data-testid="text-about-p1">
              Based in northcentral Pennsylvania with years of experience serving small businesses across the United States, we understand the challenges you face in managing your finances while running your business.
            </p>
            <p data-testid="text-about-p2">
              We help small businesses increase their profits by optimizing their bookkeeping and providing actionable data they can use to grow their business.
            </p>
            <p data-testid="text-about-p3">
              Our mission is simple: provide accurate, reliable bookkeeping services that give you peace of mind and the financial clarity you need to make informed business decisions.
            </p>
            <p data-testid="text-about-p4">
              As QuickBooks certified professionals, we stay current with the latest accounting software and best practices. We're not just about numbers—we're about building relationships and helping businesses thrive nationwide.
            </p>
            <p data-testid="text-about-p5">
              Whether you're just starting out or looking to streamline your existing bookkeeping processes, we're here to provide personalized support tailored to your unique needs, no matter where your business is located.
            </p>
          </div>
          
          <div className="flex justify-center">
            <img
              src={profileImage}
              alt="Chapel Hill Bookkeeping - Professional bookkeeper serving small businesses nationwide"
              className="w-full max-w-md rounded-md"
              width={400}
              height={400}
              loading="lazy"
              data-testid="img-profile"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
