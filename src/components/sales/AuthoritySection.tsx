import { Award, Users, Star, BookOpen } from "lucide-react";
import doctorImage from "@/assets/doctor-katia.jpg";

const credentials = [
  { icon: Award, label: "Biomédica Especialista", value: "CRBio 12345" },
  { icon: Users, label: "Pacientes Atendidas", value: "+15.000" },
  { icon: Star, label: "Anos de Experiência", value: "18 anos" },
  { icon: BookOpen, label: "Protocolos Desenvolvidos", value: "12" },
];

const AuthoritySection = () => {
  return (
    <section className="py-20 lg:py-28 bg-gradient-section">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Header */}
          <div className="mb-12">
            <p className="text-primary font-semibold uppercase tracking-widest text-sm mb-4">
              Quem Criou Este Protocolo
            </p>
            
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground mb-6 text-glow">
              Dra. Kátia{" "}
              <span className="text-primary">Haranaka</span>
            </h2>
          </div>
          
          {/* Image */}
          <div className="relative max-w-sm mx-auto mb-12">
            <img
              src={doctorImage}
              alt="Dra. Kátia Haranaka - Biomédica especialista em emagrecimento feminino"
              className="w-full rounded-2xl shadow-elegant border border-border"
            />
            
            {/* Credential badge */}
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-card p-4 rounded-xl shadow-elegant border border-border">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                  <Award className="w-6 h-6 text-primary-foreground" />
                </div>
                <div className="text-left">
                  <p className="font-bold text-foreground">Especialista Certificada</p>
                  <p className="text-sm text-muted-foreground">Saúde Feminina</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Content */}
          <div className="space-y-6 mb-12 max-w-2xl mx-auto">
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Biomédica com mais de 18 anos de experiência em saúde feminina e especialista em 
              emagrecimento natural. Desenvolveu o Protocolo Natural de Desparasitação após 
              anos de pesquisa e atendimento a milhares de mulheres.
            </p>
            
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Sua missão é ajudar mulheres a recuperarem o controle dos seus corpos de forma 
              natural, sem medicamentos agressivos ou dietas restritivas que causam mais mal do que bem.
            </p>
            
            <blockquote className="border-l-4 border-primary pl-6 italic text-foreground text-lg md:text-xl text-left">
              "Eu criei este protocolo porque vi milhares de mulheres sofrendo com soluções que 
              não funcionam. Quando você cuida do seu intestino, todo o corpo responde."
            </blockquote>
          </div>
          
          {/* Credentials grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {credentials.map((cred, index) => (
              <div
                key={index}
                className="bg-card p-4 md:p-6 rounded-xl border border-border hover:border-primary/40 hover:shadow-glow transition-all"
              >
                <cred.icon className="w-6 h-6 text-primary mx-auto mb-3" />
                <p className="font-heading text-xl md:text-2xl font-bold text-foreground">{cred.value}</p>
                <p className="text-sm text-muted-foreground">{cred.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AuthoritySection;
