import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { BookOpen } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useBusiness } from "@/hooks/useBusiness";
import { usePlan } from "@/hooks/usePlan";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { setManualPending } from "@/lib/manualPopupState";

const ManualPrimeiroAcessoPopup = () => {
  const { profile } = useBusiness();
  const { vencido, loading: planLoading } = usePlan();
  const [handled, setHandled] = useState(false);
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const btnRef = useRef<HTMLButtonElement>(null);

  const needsManual = !!profile && !(profile as any).manual_visto_em && !handled;
  const open = needsManual && !planLoading && !vencido;

  useEffect(() => {
    if (profile) setManualPending(needsManual);
  }, [profile, needsManual]);

  const marcarVisto = async () => {
    setHandled(true);
    setManualPending(false);
    try {
      await supabase
        .from("profiles")
        .update({ manual_visto_em: new Date().toISOString() } as any)
        .eq("id", (profile as any).id);
      queryClient.invalidateQueries({ queryKey: ["profile"] });
    } catch {
      /* não trava o usuário */
    }
  };

  const abrirManual = () => {
    marcarVisto();
    navigate("/dashboard/manual");
  };

  return (
    <Dialog open={open} onOpenChange={(o) => { if (!o) marcarVisto(); }}>
      <DialogContent
        className="max-w-md text-center"
        onOpenAutoFocus={(e) => { e.preventDefault(); btnRef.current?.focus(); }}
      >
        <div className="mx-auto w-14 h-14 rounded-full bg-primary/15 flex items-center justify-center">
          <BookOpen className="h-7 w-7 text-primary" />
        </div>
        <DialogTitle className="text-xl text-foreground">Bem-vindo ao ProGestão+!</DialogTitle>
        <DialogDescription className="text-sm text-muted-foreground">
          Para um bom entendimento e uso da plataforma, acesse agora o manual de uso. Clique no botão abaixo.
        </DialogDescription>
        <Button ref={btnRef} size="lg" className="w-full mt-2" onClick={abrirManual}>
          <BookOpen className="h-4 w-4 mr-2" /> Abrir o manual de uso
        </Button>
        <button
          type="button"
          onClick={marcarVisto}
          className="text-xs text-muted-foreground hover:text-foreground underline-offset-4 hover:underline"
        >
          Ver depois
        </button>
      </DialogContent>
    </Dialog>
  );
};

export default ManualPrimeiroAcessoPopup;
