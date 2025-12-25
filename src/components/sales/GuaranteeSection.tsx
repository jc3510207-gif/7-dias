import { Shield, Clock, ThumbsUp } from "lucide-react";

const GuaranteeSection = () => {
  return (
    <section className="py-20 lg:py-28 bg-gradient-section">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="bg-card rounded-3xl p-8 md:p-12 shadow-glow border border-primary/30 relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-cta/10 rounded-full translate-y-1/2 -translate-x-1/2" />
            
            <div className="relative z-10">
              {/* Shield icon */}
              <div className="w-24 h-24 md:w-32 md:h-32 bg-primary rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg">
                <Shield className="w-12 h-12 md:w-16 md:h-16 text-primary-foreground" />
              </div>
              
              {/* Content */}
              <p className="text-primary font-semibold uppercase tracking-widest text-sm mb-4">
                Sua Segurança
              </p>
              
              <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-glow">
                Garantia Incondicional de{" "}
                <span className="text-primary">7 Dias</span>
              </h2>
              
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8 max-w-xl mx-auto">
                Teste o protocolo sem nenhum risco. Se por qualquer motivo você não ficar 
                satisfeita com os resultados, basta enviar um e-mail e devolvemos 100% do seu 
                dinheiro. <span className="font-bold text-foreground">Sem perguntas. Sem burocracia.</span>
              </p>
              
              <div className="flex flex-wrap justify-center gap-6 mb-8">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-primary" />
                  <span className="text-foreground font-medium">7 dias para testar</span>
                </div>
                <div className="flex items-center gap-2">
                  <ThumbsUp className="w-5 h-5 text-primary" />
                  <span className="text-foreground font-medium">Reembolso total</span>
                </div>
              </div>
              
              <div className="pt-8 border-t border-border">
                <p className="text-muted-foreground italic text-lg max-w-lg mx-auto">
                  "Eu confio tanto neste protocolo que assumo todo o risco. Se não funcionar para você, 
                  eu prefiro devolver seu dinheiro. Simples assim."
                </p>
                <p className="text-primary font-bold mt-3">— Dra. Kátia Haranaka</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GuaranteeSection;
