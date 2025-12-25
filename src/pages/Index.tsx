import HeroSection from "@/components/sales/HeroSection";
import ProblemSection from "@/components/sales/ProblemSection";
import DreamSection from "@/components/sales/DreamSection";
import OfferSection from "@/components/sales/OfferSection";
import SecretSauceSection from "@/components/sales/SecretSauceSection";
import BenefitsSection from "@/components/sales/BenefitsSection";
import TestimonialsSection from "@/components/sales/TestimonialsSection";
import PricingSection from "@/components/sales/PricingSection";
import GuaranteeSection from "@/components/sales/GuaranteeSection";
import FAQSection from "@/components/sales/FAQSection";
import UrgencySection from "@/components/sales/UrgencySection";
import AuthoritySection from "@/components/sales/AuthoritySection";
import FinalCTASection from "@/components/sales/FinalCTASection";
import Footer from "@/components/sales/Footer";

const Index = () => {
  return (
    <main className="min-h-screen">
      {/* 1. Hero - Atenção e Promessa */}
      <HeroSection />
      
      {/* 2. Problema - Identificação (Nightmare) */}
      <ProblemSection />
      
      {/* 3. Visão de Solução (Dream) */}
      <DreamSection />
      
      {/* 4. Apresentação da Oferta */}
      <OfferSection />
      
      {/* 5. Diferencial (Secret Sauce) */}
      <SecretSauceSection />
      
      {/* 6. Benefícios + Recursos (FAB) */}
      <BenefitsSection />
      
      {/* 7. Prova Social */}
      <TestimonialsSection />
      
      {/* 8. Oferta e Planos */}
      <PricingSection />
      
      {/* 9. Garantia */}
      <GuaranteeSection />
      
      {/* 10. FAQ */}
      <FAQSection />
      
      {/* 11. Urgência e Escassez */}
      <UrgencySection />
      
      {/* 12. Autoridade e Credibilidade */}
      <AuthoritySection />
      
      {/* 13. Chamada Final + CTA */}
      <FinalCTASection />
      
      {/* 14. Rodapé */}
      <Footer />
    </main>
  );
};

export default Index;
