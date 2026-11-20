import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Settings, Store, Clock, Shield, Users, Lock, Plus, MessageSquare, ImageUp, Loader2 } from "lucide-react";
import { useBusiness } from "@/hooks/useBusiness";
import { useBusinessLogo } from "@/hooks/useBusinessLogo";
import { supabase } from "@/integrations/supabase/client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import WhatsAppConfig from "@/components/configuracoes/WhatsAppConfig";
import LembretesConfig from "@/components/configuracoes/LembretesConfig";
import AlterarSenhaCard from "@/components/configuracoes/AlterarSenhaCard";
import WorkingHoursSelector, {
  type WeekSchedule,
  getDefaultSchedule,
  scheduleToText,
} from "@/components/configuracoes/WorkingHoursSelector";

const policyOptions = [
  { value: "none", label: "Sem sinal" },
  { value: "fixed_deposit", label: "Sinal Pix fixo" },
  { value: "percentage_deposit", label: "Sinal percentual" },
  { value: "confirmation_only", label: "Apenas confirmacao" },
];

const Configuracoes = () => {
  const { businessId, business, profile } = useBusiness();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Business form
  const [bizForm, setBizForm] = useState({ name: "", phone: "", address: "" });
  const [schedule, setSchedule] = useState<WeekSchedule>(getDefaultSchedule());
  const [uploadingLogo, setUploadingLogo] = useState(false);
  const logoUrl = useBusinessLogo((business as any)?.logo_url);

  const handleLogoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file || !businessId) return;

    const allowed = ["image/png", "image/jpeg", "image/jpg", "image/webp"];
    if (!allowed.includes(file.type)) {
      toast({
        title: "Formato inválido",
        description: "Envie uma imagem PNG, JPG ou WEBP.",
        variant: "destructive",
      });
      return;
    }
    if (file.size > 1024 * 1024) {
      toast({
        title: "Arquivo muito grande",
        description: "O tamanho máximo permitido é 1MB.",
        variant: "destructive",
      });
      return;
    }

    setUploadingLogo(true);
    try {
      const ext = file.name.split(".").pop()?.toLowerCase() || "png";
      const path = `${businessId}/logo-${Date.now()}.${ext}`;
      const { error: upErr } = await supabase.storage
        .from("logos")
        .upload(path, file, { upsert: true, contentType: file.type });
      if (upErr) throw upErr;

      const { error: dbErr } = await supabase
        .from("businesses")
        .update({ logo_url: path } as any)
        .eq("id", businessId);
      if (dbErr) throw dbErr;

      queryClient.invalidateQueries({ queryKey: ["business"] });
      queryClient.invalidateQueries({ queryKey: ["business-logo"] });
      toast({ title: "Logo atualizada" });
    } catch (err: any) {
      toast({ title: "Erro ao enviar logo", description: err.message, variant: "destructive" });
    } finally {
      setUploadingLogo(false);
    }
  };

  useEffect(() => {
    if (business) {
      setBizForm({ name: business.name || "", phone: business.phone || "", address: business.address || "" });
      const wh = (business as any).working_hours as WeekSchedule | null | undefined;
      if (wh && typeof wh === "object") {
        setSchedule({ ...getDefaultSchedule(), ...wh });
      } else {
        const open = business.opening_time?.slice(0, 5) || "09:00";
        const close = business.closing_time?.slice(0, 5) || "19:00";
        const newSchedule = getDefaultSchedule();
        for (const key of Object.keys(newSchedule)) {
          newSchedule[key] = { enabled: key !== "dom", open, close };
        }
        setSchedule(newSchedule);
      }
    }
  }, [business]);

  const saveBiz = useMutation({
    mutationFn: async () => {
      // Find earliest open and latest close from schedule
      const enabledDays = Object.values(schedule).filter((d) => d.enabled);
      const opening = enabledDays.length > 0
        ? enabledDays.reduce((min, d) => (d.open < min ? d.open : min), "23:30")
        : "09:00";
      const closing = enabledDays.length > 0
        ? enabledDays.reduce((max, d) => (d.close > max ? d.close : max), "06:00")
        : "19:00";

      const { error } = await supabase.from("businesses").update({
        name: bizForm.name, phone: bizForm.phone, address: bizForm.address,
        opening_time: opening, closing_time: closing,
        working_hours: schedule as any,
      } as any).eq("id", businessId!);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["business"] });
      toast({ title: "Dados salvos" });
    },
    onError: (e: any) => toast({ title: "Erro", description: e.message, variant: "destructive" }),
  });

  // Anti-furo
  const { data: antifuro } = useQuery({
    queryKey: ["antifuro", businessId],
    queryFn: async () => {
      const { data, error } = await supabase.from("antifuro_policies").select("*").eq("business_id", businessId!).maybeSingle();
      if (error) throw error;
      return data;
    },
    enabled: !!businessId,
  });

  const [selectedPolicy, setSelectedPolicy] = useState("confirmation_only");

  useEffect(() => {
    if (antifuro) setSelectedPolicy(antifuro.policy_type);
  }, [antifuro]);

  const saveAntifuro = useMutation({
    mutationFn: async () => {
      if (antifuro) {
        const { error } = await supabase.from("antifuro_policies").update({ policy_type: selectedPolicy, updated_at: new Date().toISOString() }).eq("business_id", businessId!);
        if (error) throw error;
      } else {
        const { error } = await supabase.from("antifuro_policies").insert({ business_id: businessId!, policy_type: selectedPolicy });
        if (error) throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["antifuro"] });
      toast({ title: "Politica salva" });
    },
    onError: (e: any) => toast({ title: "Erro", description: e.message, variant: "destructive" }),
  });

  // Finance access
  const { data: financeAccess } = useQuery({
    queryKey: ["finance-access", businessId],
    queryFn: async () => {
      const { data, error } = await supabase.from("finance_access").select("business_id, name, updated_at").eq("business_id", businessId!).maybeSingle();
      if (error) throw error;
      return data;
    },
    enabled: !!businessId,
  });

  const [finForm, setFinForm] = useState({ name: "", password: "", confirm: "" });

  useEffect(() => {
    if (financeAccess) setFinForm((f) => ({ ...f, name: financeAccess.name }));
  }, [financeAccess]);

  const saveFinAccess = useMutation({
    mutationFn: async () => {
      if (finForm.password && finForm.password !== finForm.confirm) throw new Error("Senhas não conferem");
      const payload: any = { name: finForm.name };
      if (finForm.password) payload.password_hash = finForm.password;
      payload.updated_at = new Date().toISOString();

      if (financeAccess) {
        const { error } = await supabase.from("finance_access").update(payload).eq("business_id", businessId!);
        if (error) throw error;
      } else {
        if (!finForm.password) throw new Error("Senha obrigatoria");
        const { error } = await supabase.from("finance_access").insert({ ...payload, business_id: businessId! });
        if (error) throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["finance-access"] });
      toast({ title: "Acesso financeiro salvo" });
      setFinForm((f) => ({ ...f, password: "", confirm: "" }));
    },
    onError: (e: any) => toast({ title: "Erro", description: e.message, variant: "destructive" }),
  });

  // Team members
  const { data: teamMembers = [] } = useQuery({
    queryKey: ["team-members", businessId],
    queryFn: async () => {
      const { data, error } = await supabase.from("professionals").select("id, business_id, name, specialty, active, created_at, compensation_type").eq("business_id", businessId!).order("name");
      if (error) throw error;
      return data;
    },
    enabled: !!businessId,
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Configurações</h1>
        <p className="text-sm text-muted-foreground mt-1">Ajustes gerais do seu negócio</p>
      </div>

      <Tabs defaultValue="geral" className="max-w-2xl">
        <TabsList className="mb-4">
          <TabsTrigger value="geral" className="gap-1.5"><Settings className="h-3.5 w-3.5" /> Geral</TabsTrigger>
          <TabsTrigger value="whatsapp" className="gap-1.5"><MessageSquare className="h-3.5 w-3.5" /> WhatsApp IA</TabsTrigger>
        </TabsList>

        <TabsContent value="geral" className="space-y-4">
        {profile?.role === "owner" && businessId && business && (
          <LembretesConfig
            businessId={businessId}
            enabled={!!(business as any).reminders_enabled}
            hoursBefore={(business as any).reminder_hours_before ?? 24}
          />
        )}
        {/* Business info */}
        <div className="rounded-lg border border-border bg-card p-5">
          <div className="flex items-center gap-2 mb-4">
            <Store className="h-4 w-4 text-primary" />
            <h3 className="text-base font-semibold text-foreground">Dados do negócio</h3>
          </div>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-sm font-medium text-foreground">Nome</Label>
              <Input value={bizForm.name} onChange={(e) => setBizForm({ ...bizForm, name: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-medium text-foreground">Telefone</Label>
              <Input value={bizForm.phone} onChange={(e) => setBizForm({ ...bizForm, phone: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-medium text-foreground">Endereço</Label>
              <Input value={bizForm.address} onChange={(e) => setBizForm({ ...bizForm, address: e.target.value })} />
            </div>

            <div className="space-y-2 pt-2 border-t border-border">
              <Label className="text-sm font-medium text-foreground">Logo da empresa</Label>
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                {logoUrl && (
                  <div className="h-16 w-32 shrink-0 rounded-md border border-border bg-muted/40 flex items-center justify-center overflow-hidden">
                    <img src={logoUrl} alt="Logo da empresa" className="h-14 w-auto object-contain" />
                  </div>
                )}
                <label className="inline-flex">
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    className="hidden"
                    onChange={handleLogoChange}
                    disabled={uploadingLogo}
                  />
                  <Button asChild variant="outline" size="sm" disabled={uploadingLogo}>
                    <span className="cursor-pointer">
                      {uploadingLogo ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <ImageUp className="h-3.5 w-3.5" />
                      )}
                      {logoUrl ? "Trocar logo" : "Enviar logo da empresa"}
                    </span>
                  </Button>
                </label>
              </div>
              <p className="text-xs text-muted-foreground">
                Use uma imagem PNG com fundo transparente, de preferência quadrada ou horizontal.
                Tamanho recomendado: 200x200 pixels ou similar. Máximo 1MB.
              </p>
            </div>
          </div>
        </div>

        {/* Schedule */}
        <div className="rounded-lg border border-border bg-card p-5">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="h-4 w-4 text-primary" />
            <h3 className="text-base font-semibold text-foreground">Horário de funcionamento</h3>
          </div>
          <WorkingHoursSelector schedule={schedule} onChange={setSchedule} />
          <Button variant="emerald" size="sm" className="mt-4" onClick={() => saveBiz.mutate()} disabled={saveBiz.isPending}>
            {saveBiz.isPending ? "Salvando..." : "Salvar alterações"}
          </Button>
        </div>

        {/* Anti-furo */}
        <div className="rounded-lg border border-border bg-card p-5">
          <div className="flex items-center gap-2 mb-4">
            <Shield className="h-4 w-4 text-primary" />
            <h3 className="text-base font-semibold text-foreground">Política antifuro</h3>
          </div>
          <div className="space-y-3">
            {policyOptions.map((opt) => (
              <label
                key={opt.value}
                className={`flex items-center gap-3 rounded-md border px-4 py-3 cursor-pointer transition-colors ${
                  selectedPolicy === opt.value ? "border-primary bg-primary/5" : "border-border hover:border-muted-foreground/30"
                }`}
                onClick={() => setSelectedPolicy(opt.value)}
              >
                <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                  selectedPolicy === opt.value ? "border-primary" : "border-muted-foreground/50"
                }`}>
                  {selectedPolicy === opt.value && <div className="w-2 h-2 rounded-full bg-primary" />}
                </div>
                <span className="text-sm text-foreground">{opt.label}</span>
              </label>
            ))}
          </div>
          <Button variant="emerald" size="sm" className="mt-4" onClick={() => saveAntifuro.mutate()} disabled={saveAntifuro.isPending}>
            {saveAntifuro.isPending ? "Salvando..." : "Salvar politica"}
          </Button>
        </div>

        {/* Finance access */}
        <div className="rounded-lg border border-border bg-card p-5">
          <div className="flex items-center gap-2 mb-4">
            <Lock className="h-4 w-4 text-primary" />
            <h3 className="text-base font-semibold text-foreground">Acesso ao Financeiro</h3>
          </div>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-sm font-medium text-foreground">Nome do responsavel</Label>
              <Input value={finForm.name} onChange={(e) => setFinForm({ ...finForm, name: e.target.value })} required />
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-medium text-foreground">{financeAccess ? "Nova senha (deixe vazio para manter)" : "Senha"}</Label>
              <Input type="password" value={finForm.password} onChange={(e) => setFinForm({ ...finForm, password: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-medium text-foreground">Confirmar senha</Label>
              <Input type="password" value={finForm.confirm} onChange={(e) => setFinForm({ ...finForm, confirm: e.target.value })} />
            </div>
            <Button variant="emerald" size="sm" onClick={() => saveFinAccess.mutate()} disabled={saveFinAccess.isPending}>
              {saveFinAccess.isPending ? "Salvando..." : "Salvar acesso"}
            </Button>
          </div>
        </div>

        <AlterarSenhaCard />

        {/* Team */}
        <div className="rounded-lg border border-border bg-card p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-primary" />
              <h3 className="text-base font-semibold text-foreground">Equipe</h3>
            </div>
            <Button variant="outline" size="sm" onClick={() => window.location.href = "/dashboard/profissionais"}>
              <Plus className="h-3.5 w-3.5" /> Gerenciar
            </Button>
          </div>
          {teamMembers.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-4">Nenhum profissional cadastrado.</p>
          ) : (
            <div className="space-y-3">
              {teamMembers.map((m: any) => (
                <div key={m.id} className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
                      <span className="text-xs font-semibold text-muted-foreground">{m.name[0]}</span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{m.name}</p>
                      <p className="text-xs text-muted-foreground">{m.specialty || "Profissional"}</p>
                    </div>
                  </div>
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${m.active ? "bg-primary/10 text-primary" : "bg-secondary text-muted-foreground"}`}>
                    {m.active ? "Ativo" : "Inativo"}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
        </TabsContent>

        <TabsContent value="whatsapp">
          <WhatsAppConfig businessId={businessId} />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Configuracoes;
