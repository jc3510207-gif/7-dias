import { Heart, Mail, FileText, Shield } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-12 bg-foreground text-primary-foreground/70">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          {/* Mission */}
          <div className="text-center mb-10">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Heart className="w-6 h-6 text-primary-light" />
              <span className="font-heading text-xl text-primary-foreground">
                Protocolo Natural
              </span>
            </div>
            <p className="text-primary-foreground/60 italic">
              "Cuidar do seu corpo de dentro para fora"
            </p>
          </div>
          
          {/* Links */}
          <div className="flex flex-wrap justify-center gap-8 mb-10">
            <a
              href="#"
              className="flex items-center gap-2 text-primary-foreground/70 hover:text-primary-foreground transition-colors"
            >
              <FileText className="w-4 h-4" />
              <span>Termos de Uso</span>
            </a>
            <a
              href="#"
              className="flex items-center gap-2 text-primary-foreground/70 hover:text-primary-foreground transition-colors"
            >
              <Shield className="w-4 h-4" />
              <span>Política de Privacidade</span>
            </a>
            <a
              href="#"
              className="flex items-center gap-2 text-primary-foreground/70 hover:text-primary-foreground transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>Contato</span>
            </a>
          </div>
          
          {/* Disclaimer */}
          <div className="text-center text-xs text-primary-foreground/40 max-w-3xl mx-auto mb-8">
            <p className="mb-2">
              Este produto não substitui acompanhamento médico. Resultados podem variar de pessoa 
              para pessoa. As imagens são ilustrativas. Consulte um profissional de saúde antes de 
              iniciar qualquer programa alimentar.
            </p>
            <p>
              Este site não é afiliado ao Facebook, Instagram ou qualquer entidade do Meta. 
              Após sair do Facebook, a responsabilidade é inteiramente nossa.
            </p>
          </div>
          
          {/* Copyright */}
          <div className="text-center text-sm text-primary-foreground/50 pt-8 border-t border-primary-foreground/10">
            <p>
              © {new Date().getFullYear()} Protocolo Natural de Desparasitação. 
              Todos os direitos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
