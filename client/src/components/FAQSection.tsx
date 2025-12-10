import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What bookkeeping services do you offer for small businesses?",
    answer: "We offer comprehensive bookkeeping services including monthly bookkeeping, financial reporting, tax preparation support, QuickBooks setup and training, and accounts reconciliation. Our services are designed specifically for small businesses across the United States.",
  },
  {
    question: "Do you work with businesses outside of Pennsylvania?",
    answer: "Yes! While we're based in northcentral Pennsylvania, we serve small businesses nationwide. All of our bookkeeping services can be provided remotely, making it easy to work with clients across the United States.",
  },
  {
    question: "How does virtual bookkeeping work?",
    answer: "Virtual bookkeeping works seamlessly through secure cloud-based accounting software like QuickBooks. You provide us access to your financial accounts and documents, and we handle all your bookkeeping needs remotely. We communicate regularly via email, phone, or video calls to ensure everything runs smoothly.",
  },
  {
    question: "What is included in your monthly bookkeeping service?",
    answer: "Our monthly bookkeeping service includes transaction categorization, bank and credit card reconciliation, accounts payable and receivable tracking, monthly financial statements (profit & loss, balance sheet), and ongoing communication to answer your questions.",
  },
  {
    question: "Can you help me set up QuickBooks for my business?",
    answer: "Absolutely! We provide professional QuickBooks setup and training customized for your specific business needs. We'll configure your chart of accounts, set up your customers and vendors, connect your bank accounts, and train you on how to use the software effectively.",
  },
  {
    question: "How much do your bookkeeping services cost?",
    answer: "Our pricing is customized based on your business size and needs. We offer competitive rates and flexible packages for small businesses. Contact us for a free consultation and personalized quote.",
  },
];

export default function FAQSection() {
  return (
    <section id="faq" className="py-20 md:py-24 bg-muted/30">
      <div className="max-w-4xl mx-auto px-4 md:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground mb-4" data-testid="text-faq-title">
            Frequently Asked Questions About Our Bookkeeping Services
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-faq-subtitle">
            Get answers to common questions about our small business bookkeeping services
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="bg-background border border-border rounded-md px-6"
              data-testid={`accordion-faq-${index}`}
            >
              <AccordionTrigger className="text-left text-base md:text-lg font-medium py-4" data-testid={`button-faq-${index}`}>
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-4" data-testid={`text-faq-answer-${index}`}>
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
