import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "O protocolo é seguro?",
    answer:
      "Sim, 100% seguro. O protocolo utiliza apenas ingredientes naturais, sem medicamentos ou substâncias que possam causar efeitos colaterais. Foi desenvolvido por profissionais de saúde e já foi testado por mais de 48.000 mulheres com resultados positivos.",
  },
  {
    question: "Funciona para qualquer idade?",
    answer:
      "Sim! O protocolo foi desenvolvido para mulheres de todas as idades, desde jovens adultas até mulheres na menopausa. Os ingredientes naturais são seguros e eficazes independentemente da faixa etária.",
  },
  {
    question: "Preciso fazer dieta restritiva?",
    answer:
      "Não! Você não vai passar fome nem precisará cortar grupos alimentares inteiros. O protocolo foca em limpar seu organismo de dentro para fora, o que naturalmente reduz o inchaço e a compulsão alimentar. Você receberá orientações simples sobre alimentação, mas nada de sofrimento.",
  },
  {
    question: "Preciso usar medicamentos?",
    answer:
      "Não. O protocolo é 100% natural e não inclui nenhum medicamento. Utilizamos apenas ingredientes encontrados na natureza, como ervas e alimentos específicos que ajudam na limpeza intestinal.",
  },
  {
    question: "Em quanto tempo vou ver resultados?",
    answer:
      "A maioria das mulheres percebe diferenças já nos primeiros 3-4 dias, especialmente na redução do inchaço abdominal e aumento da energia. Resultados mais significativos aparecem ao completar os 7 dias do protocolo.",
  },
  {
    question: "Como recebo o acesso ao protocolo?",
    answer:
      "Imediatamente após a confirmação do pagamento, você receberá um e-mail com todas as instruções e links para acessar o material completo. O acesso é instantâneo e você pode começar no mesmo momento.",
  },
  {
    question: "O acesso é vitalício?",
    answer:
      "Sim! Uma vez adquirido, o protocolo é seu para sempre. Você pode acessar quantas vezes quiser, de qualquer dispositivo, e ainda receberá todas as atualizações futuras gratuitamente.",
  },
];

const FAQSection = () => {
  return (
    <section className="py-20 lg:py-28 bg-gradient-section-alt">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          {/* Header */}
          <div className="mb-16">
            <p className="text-primary font-semibold uppercase tracking-widest text-sm mb-4">
              Dúvidas Frequentes
            </p>
            
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground mb-6 text-glow">
              Perguntas{" "}
              <span className="text-primary">Frequentes</span>
            </h2>
            
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Tudo o que você precisa saber antes de começar sua transformação
            </p>
          </div>
          
          {/* FAQ Accordion */}
          <Accordion type="single" collapsible className="space-y-4 text-left">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card border border-border rounded-xl px-6 data-[state=open]:border-primary/40 data-[state=open]:shadow-glow transition-all"
              >
                <AccordionTrigger className="text-left font-heading text-lg font-bold text-foreground hover:text-primary hover:no-underline py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
