import { Leaf, Pill, Apple, Heart, Users, Shield } from "lucide-react";

const differentials = [
  {
    icon: Leaf,
    title: "100% Natural",
    description: "Ingredientes encontrados na natureza, sem químicos ou aditivos artificiais",
    highlight: true,
  },
  {
    icon: Pill,
    title: "Sem Medicamentos",
    description: "Nenhum remédio, suplemento caro ou substância que cause dependência",
  },
  {
    icon: Apple,
    title: "Sem Dietas Restritivas",
    description: "Você não vai passar fome nem cortar grupos alimentares inteiros",
  },
  {
    icon: Heart,
    title: "Foco na Saúde Intestinal",
    description: "Tratamos a raiz do problema, não apenas os sintomas visíveis",
  },
  {
    icon: Users,
    title: "Feito para Mulheres",
    description: "Protocolo desenvolvido considerando o metabolismo feminino",
  },
  {
    icon: Shield,
    title: "Equilíbrio Metabólico",
    description: "Restaura o funcionamento natural do seu corpo sem agressões",
  },
];

const SecretSauceSection = () => {
  return (
    <section className="py-20 lg:py-28 bg-primary text-primary-foreground relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary-dark/30 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Header */}
          <div className="mb-16">
            <p className="text-primary-foreground/70 font-semibold uppercase tracking-widest text-sm mb-4">
              O Diferencial
            </p>
            
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-6">
              Por que este protocolo é
              <br className="hidden sm:block" />
              <span className="underline decoration-cta decoration-4 underline-offset-8">diferente</span> de tudo que você já tentou?
            </h2>
            
            <p className="text-lg md:text-xl text-primary-foreground/80 leading-relaxed max-w-2xl mx-auto">
              Enquanto outras soluções tratam apenas os sintomas, o Protocolo Natural de Desparasitação 
              vai direto na causa do problema — sua saúde intestinal. É como limpar a casa por dentro, 
              para que tudo funcione perfeitamente.
            </p>
          </div>
          
          {/* Differentials Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto mb-16">
            {differentials.map((item, index) => (
              <div
                key={index}
                className={`group p-6 rounded-2xl transition-all duration-300 text-center ${
                  item.highlight
                    ? "bg-primary-foreground text-foreground shadow-elegant"
                    : "bg-primary-foreground/10 hover:bg-primary-foreground/20 border border-primary-foreground/20"
                }`}
              >
                <div
                  className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 ${
                    item.highlight
                      ? "bg-primary text-primary-foreground"
                      : "bg-primary-foreground/20"
                  }`}
                >
                  <item.icon className="w-8 h-8" />
                </div>
                
                <h3
                  className={`font-heading text-xl font-bold mb-2 ${
                    item.highlight ? "text-foreground" : "text-primary-foreground"
                  }`}
                >
                  {item.title}
                </h3>
                
                <p
                  className={`text-sm ${
                    item.highlight ? "text-muted-foreground" : "text-primary-foreground/70"
                  }`}
                >
                  {item.description}
                </p>
              </div>
            ))}
          </div>
          
          {/* Comparison Box */}
          <div className="bg-primary-foreground/10 backdrop-blur-sm p-8 rounded-2xl border border-primary-foreground/20 max-w-2xl mx-auto">
            <p className="text-lg md:text-xl text-primary-foreground/90 leading-relaxed">
              <span className="font-bold text-cta">Ao contrário de dietas restritivas</span> que 
              te deixam com fome e sem energia, ou de remédios que causam efeitos colaterais, 
              este protocolo trabalha <span className="font-bold">com</span> seu corpo, 
              não contra ele.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SecretSauceSection;
