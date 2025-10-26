import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import ContactSection from '../ContactSection';

export default function ContactSectionExample() {
  return (
    <QueryClientProvider client={queryClient}>
      <ContactSection />
      <Toaster />
    </QueryClientProvider>
  );
}
