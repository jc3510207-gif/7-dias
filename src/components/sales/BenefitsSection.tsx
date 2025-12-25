import { ArrowRight } from "lucide-react";

const benefits = [
  {
    feature: "Protocolo intestinal natural",
    benefit: "Reduz inflamações e elimina toxinas",
    result: "Barriga desincha rapidamente",
    emoji: "🍃",
  },
  {
    feature: "Rotina curta diária de 5 minutos",
    benefit: "Fácil de seguir mesmo com vida corrida",
    result: "Resultados sem sofrimento",
    emoji: "⏰",
  },
  {
    feature: "Equilíbrio do metabolismo",
    benefit: "Menos compulsão alimentar",
    result: "Controle da vontade por doces",
    emoji: "🍬",
  },
  {
    feature: "Limpeza profunda do organismo",
    benefit: "Eliminação de parasitas intestinais",
    result: "Mais energia e disposição",
    emoji: "✨",
  },
  {
    feature: "Guia alimentar simplificado",
    benefit: "Sabe exatamente o que comer",
    result: "Sem confusão ou complicação",
    emoji: "📋",
  },
  {
    feature: "Suporte ao sono reparador",
    benefit: "Melhora a qualidade do descanso",
    result: "Acorda renovada e disposta",
    emoji: "😴",
  },
];

const BenefitsSection = () => {
  return (
    <section className="py-20 lg:py-28 bg-gradient-section-alt">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Header */}
          <div className="mb-16">
            <p className="text-primary font-semibold uppercase tracking-widest text-sm mb-4">
              Benefícios Reais
            </p>
            
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground mb-6 text-glow">
              O que você vai
              <br className="hidden sm:block" />
              <span className="text-primary">conquistar</span>
            </h2>
            
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Cada elemento do protocolo foi pensado para trazer resultados reais, 
              de forma simples e natural.
            </p>
          </div>
          
          {/* Benefits List */}
          <div className="space-y-4 max-w-3xl mx-auto">
            {benefits.map((item, index) => (
              <div
                key={index}
                className="group bg-card p-6 rounded-2xl border border-border hover:border-primary/40 transition-all duration-300 hover:shadow-glow"
              >
                <div className="flex flex-col items-center text-center gap-4">
                  {/* Emoji */}
                  <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center text-3xl">
                    {item.emoji}
                  </div>
                  
                  {/* Flow: Feature → Benefit → Result */}
                  <div className="flex flex-col md:flex-row items-center gap-3 md:gap-6 w-full justify-center">
                    <div className="flex-1 md:text-right">
                      <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
                        Recurso
                      </p>
                      <p className="font-semibold text-foreground">{item.feature}</p>
                    </div>
                    
                    <ArrowRight className="w-5 h-5 text-primary shrink-0 rotate-90 md:rotate-0" />
                    
                    <div className="flex-1 md:text-center">
                      <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
                        Benefício
                      </p>
                      <p className="text-foreground">{item.benefit}</p>
                    </div>
                    
                    <ArrowRight className="w-5 h-5 text-primary shrink-0 rotate-90 md:rotate-0" />
                    
                    <div className="flex-1 md:text-left">
                      <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
                        Resultado
                      </p>
                      <p className="font-bold text-primary">{item.result}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
