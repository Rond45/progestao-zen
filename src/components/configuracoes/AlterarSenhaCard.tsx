import { useState } from "react";
import { Eye, EyeOff, KeyRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

const isRateLimit = (e: any) =>
  e?.status === 429 || /rate|too many|limit/i.test(String(e?.message || ""));

const CampoSenha = ({ id, label, value, onChange, autoComplete }: {
  id: string; label: string; value: string; onChange: (v: string) => void; autoComplete: string;
}) => {
  const [show, setShow] = useState(false);
  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="text-sm font-medium text-foreground">{label}</Label>
      <div className="relative">
        <Input id={id} type={show ? "text" : "password"} value={value} autoComplete={autoComplete}
          onChange={(e) => onChange(e.target.value)} className="pr-10" />
        <button type="button" onClick={() => setShow((s) => !s)}
          aria-label={show ? "Ocultar senha" : "Mostrar senha"}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
          {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>
    </div>
  );
};

const AlterarSenhaCard = () => {
  const { toast } = useToast();
  const [atual, setAtual] = useState("");
  const [nova, setNova] = useState("");
  const [confirma, setConfirma] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState("");

  const limpar = () => { setAtual(""); setNova(""); setConfirma(""); };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (enviando) return;
    setErro("");
    if (!atual) return setErro("Informe a senha atual.");
    if (nova.length < 8) return setErro("A nova senha precisa ter no mínimo 8 caracteres.");
    if (nova === atual) return setErro("A nova senha precisa ser diferente da atual.");
    if (nova !== confirma) return setErro("A confirmação não confere com a nova senha.");

    setEnviando(true);
    try {
      const { data: u } = await supabase.auth.getUser();
      const email = u.user?.email;
      if (!email) throw new Error("Sessão expirada. Entre novamente.");

      const { error: authErr } = await supabase.auth.signInWithPassword({ email, password: atual });
      if (authErr) {
        setErro(isRateLimit(authErr) ? "Muitas tentativas. Aguarde alguns minutos e tente de novo." : "Senha atual incorreta");
        return;
      }

      const { error: upErr } = await supabase.auth.updateUser({ password: nova });
      if (upErr) {
        if (isRateLimit(upErr)) setErro("Muitas tentativas. Aguarde alguns minutos e tente de novo.");
        else if (/weak|pwned|leaked/i.test(upErr.message)) setErro("Essa senha é muito fraca ou conhecida. Escolha outra.");
        else setErro("Não foi possível alterar a senha. Tente novamente.");
        return;
      }

      await supabase.auth.signOut({ scope: "others" });
      toast({ title: "Senha alterada com sucesso. Outros aparelhos foram desconectados." });
    } catch {
      setErro("Não foi possível alterar a senha. Tente novamente.");
    } finally {
      limpar();
      setEnviando(false);
    }
  };

  return (
    <div className="rounded-lg border border-border bg-card p-5">
      <div className="flex items-center gap-2 mb-4">
        <KeyRound className="h-4 w-4 text-primary" />
        <h3 className="text-base font-semibold text-foreground">Alterar senha</h3>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <CampoSenha id="senha-atual" label="Senha atual" value={atual} onChange={setAtual} autoComplete="current-password" />
        <CampoSenha id="senha-nova" label="Nova senha" value={nova} onChange={setNova} autoComplete="new-password" />
        <CampoSenha id="senha-confirma" label="Confirmar nova senha" value={confirma} onChange={setConfirma} autoComplete="new-password" />
        {erro && <p className="text-sm text-destructive">{erro}</p>}
        <Button type="submit" variant="emerald" size="sm" disabled={enviando}>
          {enviando ? "Alterando..." : "Alterar senha"}
        </Button>
      </form>
    </div>
  );
};

export default AlterarSenhaCard;
