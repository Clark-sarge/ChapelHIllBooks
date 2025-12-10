import { Button } from "@/components/ui/button";
import heroImage from "@assets/generated_images/Professional_bookkeeping_office_workspace_81087e00.png";

export default function HeroSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[85vh] flex items-center justify-center overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${heroImage})`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/60" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 md:px-8 text-center">
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-semibold text-white mb-6" data-testid="text-hero-title">
          Small Business Bookkeeping Services Nationwide
        </h1>
        <p className="text-lg md:text-xl text-white/90 leading-relaxed mb-8 max-w-2xl mx-auto" data-testid="text-hero-description">
          Expert bookkeeping for small businesses across the United States. From monthly bookkeeping to QuickBooks setup, we provide accurate, reliable financial services so you can focus on growing your business.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            size="lg"
            onClick={() => scrollToSection("contact")}
            className="text-base min-h-12 px-8"
            data-testid="button-hero-primary"
          >
            Schedule Consultation
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => scrollToSection("services")}
            className="text-base min-h-12 px-8 bg-background/10 backdrop-blur-sm border-white/30 text-white hover:bg-background/20"
            data-testid="button-hero-secondary"
          >
            View Our Services
          </Button>
        </div>
      </div>
    </section>
  );
}
