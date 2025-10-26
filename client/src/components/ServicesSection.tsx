import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calculator, FileText, TrendingUp, DollarSign, ClipboardCheck, Briefcase } from "lucide-react";

const services = [
  {
    icon: Calculator,
    title: "Monthly Bookkeeping",
    description: "Comprehensive monthly bookkeeping services to keep your financial records accurate and up-to-date.",
  },
  {
    icon: FileText,
    title: "Financial Reporting",
    description: "Clear, detailed financial reports that give you insights into your business performance.",
  },
  {
    icon: DollarSign,
    title: "Tax Preparation Support",
    description: "Year-round support to ensure you're ready for tax season with organized, accurate records.",
  },
  {
    icon: TrendingUp,
    title: "QuickBooks Setup",
    description: "Professional QuickBooks setup and training customized for your business needs.",
  },
  {
    icon: ClipboardCheck,
    title: "Accounts Reconciliation",
    description: "Regular bank and credit card reconciliation to catch errors and prevent fraud.",
  },
  {
    icon: Briefcase,
    title: "Payroll Services",
    description: "Accurate payroll processing and reporting to keep your employees paid on time.",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground mb-4" data-testid="text-services-title">
            Our Services
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-services-subtitle">
            Comprehensive bookkeeping solutions designed to meet the unique needs of your business
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card key={index} className="hover-elevate" data-testid={`card-service-${index}`}>
                <CardHeader>
                  <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl md:text-2xl" data-testid={`text-service-title-${index}`}>
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed" data-testid={`text-service-description-${index}`}>
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
