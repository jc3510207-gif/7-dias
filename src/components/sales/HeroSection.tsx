import { CTAButton } from "@/components/ui/cta-button";
import { Shield, Clock, Sparkles } from "lucide-react";
import heroImage from "@/assets/hero-woman.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-section-alt">
      {/* Decorative elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 py-16 lg:py-24">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary/20 rounded-full border border-primary/30 mb-8 animate-fade-up">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-semibold text-primary">Protocolo Natural de 7 Dias</span>
          </div>
          
          {/* Headline */}
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-foreground leading-tight mb-6 animate-fade-up text-glow">
            Elimine até{" "}
            <span className="text-primary">6kg de gordura</span>
            <br className="hidden sm:block" />
            teimosa em apenas{" "}
            <span className="text-cta text-cta-glow">7 dias</span>
            <br className="hidden sm:block" />
            — sem passar fome
          </h1>
          
          {/* Subheadline */}
          <p className="text-lg md:text-xl lg:text-2xl text-muted-foreground leading-relaxed max-w-2xl mb-10 animate-fade-up" style={{ animationDelay: "0.1s" }}>
            Reduza inflamações, controle a vontade por doces e recupere o controle do seu corpo com um 
            protocolo natural, simples e acessível.
          </p>
          
          {/* CTA */}
          <div className="flex flex-col items-center gap-4 mb-10 animate-fade-up" style={{ animationDelay: "0.2s" }}>
            <CTAButton size="xl" pulse className="text-lg md:text-xl px-10 md:px-14 py-5 md:py-6">
              Comprar Agora por apenas R$1,99
            </CTAButton>
            <p className="text-sm text-muted-foreground flex items-center gap-4 flex-wrap justify-center">
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-primary" />
                Acesso imediato
              </span>
              <span className="flex items-center gap-1.5">
                <Shield className="w-4 h-4 text-primary" />
                Sem riscos
              </span>
            </p>
          </div>
          
          {/* Hero Image */}
          <div className="relative w-full max-w-lg mx-auto mb-10 animate-fade-up" style={{ animationDelay: "0.3s" }}>
            <div className="relative z-10">
              <img
                src={heroImage}
                alt="Mulher saudável e confiante após o protocolo"
                className="w-full h-auto rounded-2xl shadow-elegant border border-border"
              />
              
              {/* Floating card */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-card p-4 rounded-xl shadow-elegant border border-border animate-float">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                    <span className="text-2xl">🌿</span>
                  </div>
                  <div className="text-left">
                    <p className="font-semibold text-foreground">100% Natural</p>
                    <p className="text-sm text-muted-foreground">Sem medicamentos</p>
                  </div>
                </div>
              </div>
              
              {/* Results badge */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-2 rounded-full shadow-lg">
                <p className="font-semibold text-sm whitespace-nowrap">Resultados em 7 dias</p>
              </div>
            </div>
          </div>
          
          {/* Social proof */}
          <div className="flex flex-col sm:flex-row items-center gap-4 pt-6 border-t border-border animate-fade-up" style={{ animationDelay: "0.4s" }}>
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="w-10 h-10 rounded-full bg-primary/30 border-2 border-background flex items-center justify-center text-xs font-medium text-primary"
                >
                  {["M", "A", "C", "L"][i - 1]}
                </div>
              ))}
            </div>
            <div className="text-center sm:text-left">
              <p className="text-sm font-semibold text-foreground">+48.000 mulheres</p>
              <p className="text-xs text-muted-foreground">já transformaram seus corpos</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
