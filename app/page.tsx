import {
  AnnouncementBar,
  BenefitsSection,
  BundlesSection,
  FAQSection,
  FinalCTASection,
  HeroSection,
  PerfectForSection,
  TestimonialsSection,
  TrustBar,
} from "@/components/Sections";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <AnnouncementBar />
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <BenefitsSection />
        <ProductsAndBundles />
        <PerfectForSection />
        <TestimonialsSection />
        <FAQSection />
        <TrustBar />
        <FinalCTASection />
      </main>
      <Footer />
    </div>
  );
}

function ProductsAndBundles() {
  return (
    <div className="bg-gradient-to-b from-[var(--color-page-bg)] via-white to-brand-blushSoft/40">
      <ProductsSectionShim />
      <BundlesSection />
    </div>
  );
}

// Importing ProductsSection directly above would create a circular dependency
// with the combined section wrapper, so we re-export via a thin shim here.
import { ProductsSection as BaseProductsSection } from "@/components/Sections";

function ProductsSectionShim() {
  return <BaseProductsSection />;
}

