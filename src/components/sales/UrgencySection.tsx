import { CTAButton } from "@/components/ui/cta-button";
import { Clock, AlertTriangle, Users } from "lucide-react";
import { useState, useEffect } from "react";

const UrgencySection = () => {
  const [timeLeft, setTimeLeft] = useState({
    hours: 2,
    minutes: 47,
    seconds: 33,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { hours, minutes, seconds } = prev;
        
        if (seconds > 0) {
          seconds--;
        } else if (minutes > 0) {
          minutes--;
          seconds = 59;
        } else if (hours > 0) {
          hours--;
          minutes = 59;
          seconds = 59;
        }
        
        return { hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatNumber = (num: number) => num.toString().padStart(2, "0");

  return (
    <section className="py-16 bg-destructive/10 border-y border-destructive/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          {/* Alert badge */}
          <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-destructive/20 text-destructive rounded-full mb-6">
            <AlertTriangle className="w-4 h-4" />
            <span className="font-bold text-sm uppercase tracking-wider">Atenção: Oferta por tempo limitado</span>
          </div>
          
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Esta condição especial pode sair do ar a{" "}
            <span className="text-destructive">qualquer momento</span>
          </h2>
          
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            O preço promocional de R$1,99 é exclusivo para esta campanha. 
            Após o encerramento, o valor volta ao normal de R$47,00.
          </p>
          
          {/* Countdown */}
          <div className="flex justify-center gap-3 md:gap-4 mb-8">
            <div className="bg-card p-4 md:p-6 rounded-xl border border-border shadow-elegant min-w-[70px] md:min-w-[90px]">
              <p className="text-3xl md:text-5xl font-heading font-bold text-foreground">
                {formatNumber(timeLeft.hours)}
              </p>
              <p className="text-xs text-muted-foreground uppercase tracking-wider mt-1">Horas</p>
            </div>
            <div className="flex items-center text-2xl md:text-3xl text-muted-foreground font-bold">:</div>
            <div className="bg-card p-4 md:p-6 rounded-xl border border-border shadow-elegant min-w-[70px] md:min-w-[90px]">
              <p className="text-3xl md:text-5xl font-heading font-bold text-foreground">
                {formatNumber(timeLeft.minutes)}
              </p>
              <p className="text-xs text-muted-foreground uppercase tracking-wider mt-1">Minutos</p>
            </div>
            <div className="flex items-center text-2xl md:text-3xl text-muted-foreground font-bold">:</div>
            <div className="bg-card p-4 md:p-6 rounded-xl border border-border shadow-elegant min-w-[70px] md:min-w-[90px]">
              <p className="text-3xl md:text-5xl font-heading font-bold text-foreground">
                {formatNumber(timeLeft.seconds)}
              </p>
              <p className="text-xs text-muted-foreground uppercase tracking-wider mt-1">Segundos</p>
            </div>
          </div>
          
          {/* Scarcity */}
          <div className="flex items-center justify-center gap-2 text-muted-foreground mb-8">
            <Users className="w-5 h-5 text-primary" />
            <span>
              <span className="font-bold text-foreground">127 pessoas</span> estão vendo esta página agora
            </span>
          </div>
          
          <CTAButton size="xl" pulse>
            <Clock className="w-5 h-5" />
            Garantir Minha Vaga Agora
          </CTAButton>
        </div>
      </div>
    </section>
  );
};

export default UrgencySection;
