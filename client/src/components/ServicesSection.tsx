import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calculator, FileText, TrendingUp, DollarSign, ClipboardCheck } from "lucide-react";

const services = [
  {
    icon: Calculator,
    title: "Monthly Bookkeeping",
    description: "Comprehensive monthly bookkeeping services for small businesses. We handle transaction categorization, expense tracking, and financial record maintenance so your books are always accurate and up-to-date.",
  },
  {
    icon: FileText,
    title: "Financial Reporting",
    description: "Get clear, detailed financial reports including profit and loss statements, balance sheets, and cash flow analysis. Make informed business decisions with actionable insights into your company's performance.",
  },
  {
    icon: DollarSign,
    title: "Tax Preparation Support",
    description: "Year-round tax preparation support to keep you organized for tax season. We maintain accurate records, track deductible expenses, and work with your CPA to ensure a smooth filing process.",
  },
  {
    icon: TrendingUp,
    title: "QuickBooks Setup",
    description: "Professional QuickBooks Online and Desktop setup and training for small businesses. We configure your chart of accounts, connect bank feeds, and provide personalized training for your team.",
  },
  {
    icon: ClipboardCheck,
    title: "Accounts Reconciliation",
    description: "Regular bank and credit card reconciliation services to catch errors, prevent fraud, and ensure your financial records match your actual account balances. We reconcile all accounts monthly and provide detailed reports highlighting any discrepancies that need attention.",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground mb-4" data-testid="text-services-title">
            Small Business Bookkeeping Services
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-services-subtitle">
            Professional bookkeeping solutions for small businesses across the United States. From monthly bookkeeping to QuickBooks setup, we handle your finances so you can focus on growth.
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
