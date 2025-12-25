import { CTAButton } from "@/components/ui/cta-button";
import { Heart, Shield, Sparkles, ArrowRight } from "lucide-react";

const FinalCTASection = () => {
  return (
    <section className="py-20 lg:py-28 bg-primary text-primary-foreground relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary-dark/30 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary-foreground/10 rounded-full border border-primary-foreground/20 mb-8">
            <Heart className="w-4 h-4" />
            <span className="text-sm font-semibold">Cuide de você</span>
          </div>
          
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-6">
            Você não precisa sofrer
            <br className="hidden sm:block" />
            <span className="underline decoration-cta decoration-4 underline-offset-8">para emagrecer</span>
          </h2>
          
          <p className="text-xl md:text-2xl text-primary-foreground/80 leading-relaxed mb-10 max-w-2xl mx-auto">
            Comece hoje mesmo a cuidar do seu corpo de dentro para fora. 
            Em apenas 7 dias, você pode sentir a diferença que milhares de mulheres já sentiram.
          </p>
          
          {/* Benefits summary */}
          <div className="flex flex-wrap justify-center gap-6 mb-10">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-cta" />
              <span className="font-medium">Resultados em 7 dias</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-cta" />
              <span className="font-medium">Garantia de 7 dias</span>
            </div>
            <div className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-cta" />
              <span className="font-medium">100% Natural</span>
            </div>
          </div>
          
          <CTAButton
            size="xl"
            pulse
            className="text-xl md:text-2xl px-10 md:px-14 py-5 md:py-7"
          >
            Começar Agora por Apenas R$1,99
            <ArrowRight className="w-6 h-6" />
          </CTAButton>
          
          <p className="mt-8 text-sm text-primary-foreground/60">
            Acesso imediato • Pagamento seguro • Garantia incondicional
          </p>
        </div>
      </div>
    </section>
  );
};

export default FinalCTASection;
