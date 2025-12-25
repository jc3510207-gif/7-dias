import { CheckCircle2, Sparkles, Sun, Heart, Smile, Zap } from "lucide-react";

const dreams = [
  {
    icon: Sun,
    title: "Corpo mais leve",
    description: "Acorde se sentindo renovada, sem aquela sensação de peso constante",
  },
  {
    icon: Sparkles,
    title: "Barriga visivelmente desinchada",
    description: "Finalmente se sentir confortável nas suas roupas favoritas",
  },
  {
    icon: Zap,
    title: "Mais energia ao acordar",
    description: "Disposição para enfrentar o dia com entusiasmo e vitalidade",
  },
  {
    icon: Heart,
    title: "Controle sobre a alimentação",
    description: "Sem aquela compulsão por doces que sabota seus esforços",
  },
  {
    icon: Smile,
    title: "Autoestima restaurada",
    description: "Voltar a se olhar no espelho com orgulho e confiança",
  },
];

const DreamSection = () => {
  return (
    <section className="py-20 lg:py-28 bg-gradient-section-alt relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Header */}
          <div className="mb-16">
            <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary/20 rounded-full border border-primary/30 mb-6">
              <CheckCircle2 className="w-4 h-4 text-primary" />
              <span className="text-sm font-semibold text-primary">Imagine sua transformação</span>
            </div>
            
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground mb-6 text-glow">
              Agora imagine como será
              <br className="hidden sm:block" />
              <span className="text-primary">daqui a 7 dias</span>
            </h2>
            
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Feche os olhos e imagine acordar uma semana a partir de agora, se olhar no espelho e 
              finalmente ver os resultados que você sempre quis. Isso é mais do que possível — 
              é o que acontece quando você cuida do seu corpo de dentro para fora.
            </p>
          </div>
          
          {/* Dreams Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto mb-16">
            {dreams.map((dream, index) => (
              <div
                key={index}
                className="group bg-card p-6 rounded-2xl border border-border hover:border-primary/40 transition-all duration-300 hover:shadow-glow text-center"
              >
                <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  <dream.icon className="w-8 h-8 text-primary group-hover:text-primary-foreground" />
                </div>
                
                <h3 className="font-heading text-xl font-bold text-foreground mb-2">
                  {dream.title}
                </h3>
                
                <p className="text-muted-foreground">
                  {dream.description}
                </p>
              </div>
            ))}
          </div>
          
          {/* Quote */}
          <p className="text-xl md:text-2xl text-foreground font-heading italic max-w-2xl mx-auto">
            "A jornada de mil quilômetros começa com um único passo. O seu começa 
            <span className="text-primary font-bold"> agora</span>."
          </p>
        </div>
      </div>
    </section>
  );
};

export default DreamSection;
