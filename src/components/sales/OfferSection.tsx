import { CTAButton } from "@/components/ui/cta-button";
import { Check, ArrowRight, ArrowDown } from "lucide-react";
import productMockup from "@/assets/product-mockup.jpg";

const steps = [
  {
    number: "01",
    title: "Compra e Acesso Imediato",
    description: "Receba tudo no seu e-mail em segundos após a confirmação do pagamento",
  },
  {
    number: "02",
    title: "Protocolo Personalizado",
    description: "Orientações adaptadas para diferentes tipos de corpo e necessidades",
  },
  {
    number: "03",
    title: "Rotina Diária de 5 Minutos",
    description: "Passos simples que se encaixam na sua vida corrida",
  },
  {
    number: "04",
    title: "Resultados em até 7 Dias",
    description: "Veja mudanças reais no seu corpo ainda na primeira semana",
  },
];

const OfferSection = () => {
  return (
    <section className="py-20 lg:py-28 bg-gradient-section" id="oferta">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Header */}
          <div className="mb-12">
            <p className="text-primary font-semibold uppercase tracking-widest text-sm mb-4">
              A Solução
            </p>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground mb-6 text-glow">
              Protocolo Natural de
              <br className="hidden sm:block" />
              <span className="text-primary">Desparasitação</span> em 7 Dias
            </h2>
            
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Um método simples, prático e 100% natural desenvolvido especialmente para mulheres 
              que querem eliminar gordura teimosa, desinchar e recuperar a energia — sem passar 
              fome e sem medicamentos.
            </p>
          </div>
          
          {/* Product Mockup */}
          <div className="relative max-w-md mx-auto mb-12">
            <img
              src={productMockup}
              alt="Protocolo Natural de Desparasitação - Mockup do produto digital"
              className="w-full h-auto rounded-2xl shadow-elegant border border-border"
            />
          </div>
          
          {/* Benefits */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {[
              "Elimina toxinas e parasitas do intestino",
              "Reduz inflamação e inchaço abdominal",
              "Acelera o metabolismo naturalmente",
              "Diminui a compulsão por doces",
              "Melhora a qualidade do sono",
            ].map((benefit, index) => (
              <div key={index} className="flex items-center gap-2 bg-card px-4 py-2.5 rounded-full border border-border">
                <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center shrink-0">
                  <Check className="w-3 h-3 text-primary-foreground" />
                </div>
                <span className="text-foreground text-sm font-medium">{benefit}</span>
              </div>
            ))}
          </div>
          
          {/* CTA */}
          <CTAButton size="lg" className="mb-16">
            Quero Começar Agora <ArrowRight className="w-5 h-5" />
          </CTAButton>
        </div>
        
        {/* How it works */}
        <div className="max-w-4xl mx-auto">
          <h3 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold text-center text-foreground mb-12 text-glow">
            Como funciona em <span className="text-primary">4 passos simples</span>
          </h3>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, index) => (
              <div
                key={index}
                className="relative bg-card p-6 rounded-2xl border border-border hover:border-primary/40 transition-all duration-300 hover:shadow-glow text-center"
              >
                <div className="w-12 h-12 bg-primary text-primary-foreground rounded-xl flex items-center justify-center font-bold text-lg mx-auto mb-4">
                  {step.number}
                </div>
                
                <h4 className="font-heading text-lg font-bold text-foreground mb-2">
                  {step.title}
                </h4>
                
                <p className="text-muted-foreground text-sm">
                  {step.description}
                </p>
                
                {index < steps.length - 1 && (
                  <>
                    <div className="hidden lg:block absolute top-1/2 -right-3 transform -translate-y-1/2 z-20">
                      <ArrowRight className="w-6 h-6 text-primary/50" />
                    </div>
                    <div className="lg:hidden absolute -bottom-3 left-1/2 transform -translate-x-1/2 z-20">
                      <ArrowDown className="w-6 h-6 text-primary/50" />
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default OfferSection;
