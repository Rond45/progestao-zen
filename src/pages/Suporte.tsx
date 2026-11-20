import { useNavigate } from "react-router-dom";
import { ArrowLeft, Clock, Mail, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SUPORTE } from "@/lib/suporte";

const Suporte = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-10 max-w-3xl">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar
        </button>

        <h1 className="text-3xl font-bold text-foreground mt-6">Suporte</h1>
        <p className="text-sm text-muted-foreground mt-2">Fale com a equipe do ProGestão+.</p>

        <div className="mt-8 rounded-lg border border-border bg-card p-5 space-y-4">
          <div className="flex items-start gap-2">
            <MessageCircle className="h-4 w-4 text-primary mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-foreground">WhatsApp</p>
              <p className="text-sm text-muted-foreground">{SUPORTE.whatsappExibicao}</p>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <Mail className="h-4 w-4 text-primary mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-foreground">E-mail</p>
              <a href={SUPORTE.emailLink} className="text-sm text-primary hover:underline">{SUPORTE.email}</a>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <Clock className="h-4 w-4 text-primary mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-foreground">Horário de atendimento</p>
              <p className="text-sm text-muted-foreground">{SUPORTE.horario}</p>
              <p className="text-sm text-muted-foreground">{SUPORTE.foraHorario}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 pt-2">
            <Button asChild><a href={SUPORTE.whatsappLink} target="_blank" rel="noopener noreferrer">Falar no WhatsApp</a></Button>
            <Button asChild variant="outline"><a href={SUPORTE.emailLink}>Enviar e-mail</a></Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Suporte;
