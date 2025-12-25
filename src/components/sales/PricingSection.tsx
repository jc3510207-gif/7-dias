import { CTAButton } from "@/components/ui/cta-button";
import { Check, Crown, Sparkles } from "lucide-react";

const plans = [
  {
    name: "Plano Essencial",
    price: "1,99",
    description: "Ideal para quem quer começar agora",
    popular: false,
    features: [
      "Protocolo Natural de Desparasitação em 7 dias",
      "Acesso imediato após a compra",
      "Guia passo a passo completo",
      "Lista de alimentos recomendados",
      "Suporte por e-mail",
    ],
  },
  {
    name: "Plano Completo",
    price: "7,99",
    description: "Melhor custo-benefício",
    popular: true,
    features: [
      "Tudo do Plano Essencial",
      "Bônus #1: Receitas Detox Exclusivas",
      "Bônus #2: Guia de Chás Naturais",
      "Bônus #3: Calendário de Acompanhamento",
      "Suporte prioritário via WhatsApp",
      "Atualizações gratuitas vitalícias",
    ],
  },
];

const PricingSection = () => {
  return (
    <section className="py-20 lg:py-28 bg-gradient-section-alt" id="precos">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Header */}
          <div className="mb-16">
            <p className="text-primary font-semibold uppercase tracking-widest text-sm mb-4">
              Investimento
            </p>
            
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground mb-6 text-glow">
              Escolha o plano ideal
              <br className="hidden sm:block" />
              <span className="text-primary">para você</span>
            </h2>
            
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Um investimento menor que um café para transformar sua saúde
            </p>
          </div>
          
          {/* Pricing Cards */}
          <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto mb-12">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`relative rounded-2xl overflow-hidden transition-all duration-300 ${
                  plan.popular
                    ? "border-2 border-primary shadow-glow scale-105"
                    : "border border-border hover:border-primary/40 hover:shadow-glow"
                }`}
              >
                {/* Popular badge */}
                {plan.popular && (
                  <div className="absolute top-0 left-0 right-0 bg-primary text-primary-foreground py-2.5 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <Crown className="w-4 h-4" />
                      <span className="text-sm font-bold uppercase tracking-wider">Mais Popular</span>
                    </div>
                  </div>
                )}
                
                <div className={`bg-card p-8 text-center ${plan.popular ? "pt-16" : ""}`}>
                  {/* Plan header */}
                  <div className="mb-8">
                    <h3 className="font-heading text-2xl font-bold text-foreground mb-2">
                      {plan.name}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-6">{plan.description}</p>
                    
                    <div className="flex items-baseline justify-center gap-1">
                      <span className="text-muted-foreground text-xl">R$</span>
                      <span className="text-5xl md:text-6xl font-heading font-bold text-foreground">
                        {plan.price}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">pagamento único</p>
                  </div>
                  
                  {/* Features */}
                  <ul className="space-y-4 mb-8 text-left">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-3">
                        <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3 h-3 text-primary-foreground" />
                        </div>
                        <span className="text-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  {/* CTA */}
                  <CTAButton
                    variant={plan.popular ? "primary" : "outline"}
                    size="lg"
                    pulse={plan.popular}
                    className="w-full"
                  >
                    {plan.popular && <Sparkles className="w-5 h-5" />}
                    Quero Este Plano
                  </CTAButton>
                </div>
              </div>
            ))}
          </div>
          
          {/* Trust badges */}
          <div className="flex flex-wrap justify-center gap-6">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Check className="w-5 h-5 text-primary" />
              <span className="text-sm">Pagamento 100% seguro</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Check className="w-5 h-5 text-primary" />
              <span className="text-sm">Acesso imediato</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Check className="w-5 h-5 text-primary" />
              <span className="text-sm">Garantia de 7 dias</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
