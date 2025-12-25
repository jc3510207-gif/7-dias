import problemImage from "@/assets/problem-woman.jpg";
import { XCircle } from "lucide-react";

const problems = [
  "Barriga que não diminui mesmo fazendo dieta",
  "Cansaço constante que atrapalha seu dia a dia",
  "Desejo incontrolável por doces e carboidratos",
  "Frustração com tentativas anteriores que não funcionaram",
  "Inchaço persistente que te deixa desconfortável",
  "Intestino irregular e desconforto abdominal",
];

const ProblemSection = () => {
  return (
    <section className="py-20 lg:py-28 bg-gradient-section">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Header */}
          <div className="mb-12">
            <p className="text-primary font-semibold uppercase tracking-widest text-sm mb-4">
              Você se identifica?
            </p>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground mb-6 text-glow">
              A sensação de que{" "}
              <span className="text-primary">nada funciona</span>
              <br className="hidden sm:block" />
              para você
            </h2>
          </div>
          
          {/* Image */}
          <div className="relative max-w-sm mx-auto mb-12">
            <img
              src={problemImage}
              alt="Mulher frustrada olhando no espelho"
              className="w-full rounded-2xl shadow-elegant border border-border"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent rounded-2xl" />
          </div>
          
          {/* Content */}
          <div className="space-y-6 mb-12">
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Eu sei como é frustrante acordar todos os dias, olhar no espelho e sentir que seu corpo 
              não responde aos seus esforços. Você já tentou de tudo — dietas restritivas, exercícios 
              intensos, chás milagrosos — e ainda assim a balança não se move.
            </p>
            
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Mas não é sua culpa. O problema pode estar onde você menos espera: 
              <span className="font-bold text-foreground"> no seu intestino.</span>
            </p>
          </div>
          
          {/* Problems Grid */}
          <div className="grid sm:grid-cols-2 gap-4 max-w-2xl mx-auto mb-12">
            {problems.map((problem, index) => (
              <div
                key={index}
                className="flex items-center gap-3 p-4 bg-card rounded-xl border border-border hover:border-destructive/40 transition-colors text-left"
              >
                <XCircle className="w-5 h-5 text-destructive shrink-0" />
                <span className="text-foreground">{problem}</span>
              </div>
            ))}
          </div>
          
          {/* Quote */}
          <p className="text-muted-foreground italic text-lg border-l-4 border-primary pl-6 text-left max-w-xl mx-auto">
            "Eu sei exatamente como você se sente. E quero te mostrar que existe uma saída — 
            mais simples do que você imagina."
          </p>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
