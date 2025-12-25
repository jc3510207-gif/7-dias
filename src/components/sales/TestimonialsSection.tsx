import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Mariana Silva",
    age: 38,
    location: "São Paulo, SP",
    before: "Já tinha tentado de tudo. Dietas, exercícios intensos, chás... Nada funcionava.",
    after: "Em poucos dias minha barriga desinchou e voltei a me sentir bem comigo mesma. Não acreditava que algo tão simples pudesse fazer tanta diferença!",
    result: "Perdeu 5kg em 7 dias",
  },
  {
    name: "Carla Mendes",
    age: 45,
    location: "Rio de Janeiro, RJ",
    before: "Vivia cansada e com aquela barriga que não desinchava nunca.",
    after: "Hoje acordo disposta, minha digestão melhorou muito e finalmente consigo usar minhas roupas sem vergonha. É como se tivesse ganhado um corpo novo!",
    result: "Eliminou o inchaço em 5 dias",
  },
  {
    name: "Ana Paula Costa",
    age: 32,
    location: "Belo Horizonte, MG",
    before: "Minha maior luta era a compulsão por doces. Depois do almoço era impossível resistir.",
    after: "Não sei explicar, mas a vontade simplesmente diminuiu. Consigo controlar o que como sem sofrimento. Isso mudou minha vida!",
    result: "Controlou a compulsão alimentar",
  },
  {
    name: "Luciana Ferreira",
    age: 41,
    location: "Curitiba, PR",
    before: "Achava que era normal viver com o intestino preso e a barriga estufada.",
    after: "Descobri que não era normal! Em uma semana meu intestino regulou e a diferença na barriga é visível. Meu marido até comentou!",
    result: "Regulou o intestino em 4 dias",
  },
];

const TestimonialsSection = () => {
  return (
    <section className="py-20 lg:py-28 bg-gradient-section">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Header */}
          <div className="mb-16">
            <p className="text-primary font-semibold uppercase tracking-widest text-sm mb-4">
              Histórias Reais
            </p>
            
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground mb-6 text-glow">
              Mais de <span className="text-primary">48.000 mulheres</span>
              <br className="hidden sm:block" />
              já transformaram seus corpos
            </h2>
            
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Veja o que mulheres como você estão dizendo sobre o protocolo
            </p>
          </div>
          
          {/* Testimonials Grid */}
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-12">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-card p-8 rounded-2xl border border-border hover:border-primary/40 hover:shadow-glow transition-all duration-300 text-center"
              >
                {/* Quote icon */}
                <Quote className="w-10 h-10 text-primary/30 mx-auto mb-4" />
                
                {/* Stars */}
                <div className="flex gap-1 justify-center mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-5 h-5 fill-cta text-cta" />
                  ))}
                </div>
                
                {/* Content */}
                <div className="space-y-4 mb-6">
                  <p className="text-muted-foreground text-sm italic">
                    "{testimonial.before}"
                  </p>
                  <p className="text-foreground leading-relaxed">
                    "{testimonial.after}"
                  </p>
                </div>
                
                {/* Result badge */}
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/20 rounded-full mb-6">
                  <span className="text-sm font-bold text-primary">{testimonial.result}</span>
                </div>
                
                {/* Author */}
                <div className="flex flex-col items-center gap-3 pt-4 border-t border-border">
                  <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-lg">
                    {testimonial.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div>
                    <p className="font-bold text-foreground">
                      {testimonial.name}, {testimonial.age} anos
                    </p>
                    <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* Social proof bar */}
          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-8">
            <div className="px-6">
              <p className="text-4xl md:text-5xl font-heading font-bold text-primary">48.000+</p>
              <p className="text-sm text-muted-foreground">Mulheres transformadas</p>
            </div>
            <div className="hidden sm:block w-px bg-border" />
            <div className="px-6">
              <p className="text-4xl md:text-5xl font-heading font-bold text-primary">4.9/5</p>
              <p className="text-sm text-muted-foreground">Avaliação média</p>
            </div>
            <div className="hidden sm:block w-px bg-border" />
            <div className="px-6">
              <p className="text-4xl md:text-5xl font-heading font-bold text-primary">97%</p>
              <p className="text-sm text-muted-foreground">Taxa de satisfação</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
