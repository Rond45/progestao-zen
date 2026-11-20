import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowUp, BookOpen, LifeBuoy, MessageCircle, Mail, Clock } from "lucide-react";
import { SUPORTE } from "@/lib/suporte";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

type Secao = {
  id: string;
  titulo: string;
  plano?: string;
  serve: string;
  passos: string[];
  dicas: string[];
};

const SECOES: Secao[] = [
  {
    id: "primeiros-passos",
    titulo: "Primeiros passos",
    serve: "Deixar o sistema pronto para usar no dia a dia do seu negócio.",
    passos: [
      "Crie sua conta com nome, e-mail e senha e aceite os Termos de Uso e a Política de Privacidade.",
      "Escolha se o seu negócio é uma barbearia ou um salão. As cores do sistema seguem a sua escolha.",
      "Você ganha 7 dias de teste grátis com tudo liberado, sem precisar cadastrar cartão.",
      "Em Configurações, preencha os dados do negócio e o horário de funcionamento de cada dia.",
      "Em Serviços, cadastre o que você oferece, com preço e duração.",
      "Em Profissionais, cadastre quem atende no seu negócio.",
      "Pronto: já pode marcar horários na Agenda.",
    ],
    dicas: [
      "Sem serviços e profissionais cadastrados a Agenda não consegue marcar horários.",
      "O horário de funcionamento impede marcações fora do expediente.",
    ],
  },
  {
    id: "painel",
    titulo: "Painel",
    serve: "Mostrar um resumo rápido do seu dia, incluindo a agenda de hoje.",
    passos: [
      "Clique em \"Painel\" no menu lateral.",
      "Veja os números principais e a lista \"Agenda de hoje\".",
    ],
    dicas: ["Abra o Painel logo cedo para saber como será o dia."],
  },
  {
    id: "agenda",
    titulo: "Agenda",
    serve: "Marcar, remarcar, cancelar e finalizar os horários dos seus clientes.",
    passos: [
      "Clique em \"Novo agendamento\".",
      "Escolha o cliente, o profissional, o serviço, a data e o horário.",
      "Se o seu negócio usa a política antifuro, marque \"Li e aceito a política em nome do cliente\".",
      "Para mudar o horário, use o botão \"Reagendar\", escolha o novo horário e clique em \"Confirmar reagendamento\".",
      "Para desmarcar, use o botão \"Cancelar\" do horário.",
      "Quando o cliente for atendido, use \"Finalizar\". O valor entra automaticamente no Financeiro.",
    ],
    dicas: [
      "O sistema não deixa marcar dois clientes no mesmo horário com o mesmo profissional.",
      "Um pequeno indicador ao lado do horário mostra se o lembrete por WhatsApp foi enviado e se o cliente confirmou ou cancelou.",
    ],
  },
  {
    id: "atendimento",
    titulo: "Atendimento rápido",
    serve: "Atender quem chega sem horário marcado (balcão ou ordem de chegada).",
    passos: [
      "Clique em \"Atendimento\" no menu.",
      "Escolha o cliente (ou \"Cliente avulso (sem cadastro)\") e o profissional. Se precisar, use o cadastro rápido de cliente.",
      "Escolha um serviço e clique em \"Adicionar\". Faça o mesmo com produtos, se houver.",
      "Confira o \"Resumo da comanda\" e escolha a forma de pagamento: Dinheiro, Pix ou Cartão.",
      "Clique em \"Finalizar atendimento\".",
    ],
    dicas: [
      "O botão de finalizar só libera quando a comanda tem pelo menos um item.",
      "Produtos na comanda dependem do plano Premium.",
    ],
  },
  {
    id: "clientes",
    titulo: "Clientes",
    serve: "Guardar os dados dos seus clientes e ver tudo o que cada um já fez.",
    passos: [
      "Clique em \"Clientes\" e depois em \"Novo cliente\".",
      "Preencha nome, telefone e observações e clique em \"Salvar\".",
      "Use a busca para achar alguém pelo nome ou telefone.",
      "Clique no cliente para abrir a ficha: histórico de serviços, serviços realizados e total gasto.",
      "Para corrigir dados, use \"Editar\".",
    ],
    dicas: ["Cadastre o telefone com WhatsApp para o cliente receber os lembretes."],
  },
  {
    id: "profissionais",
    titulo: "Profissionais",
    serve: "Cadastrar sua equipe e definir como cada um ganha.",
    passos: [
      "Clique em \"Profissionais\" e adicione um novo profissional.",
      "Informe nome e especialidade.",
      "Em \"Forma de ganho\", escolha Porcentagem (informe o percentual de comissão) ou Salário (informe o salário mensal).",
      "Clique em \"Salvar\".",
      "Clique no profissional para ver a ficha: serviços realizados, clientes atendidos e total bruto.",
    ],
    dicas: [
      "Cada plano tem um limite de profissionais. Ao atingir, o sistema avisa e sugere mudar de plano.",
      "A forma de ganho é usada no cálculo das comissões do Financeiro.",
    ],
  },
  {
    id: "servicos",
    titulo: "Serviços",
    serve: "Montar a lista do que você oferece, com preço e tempo.",
    passos: [
      "Clique em \"Serviços\" e depois em \"Novo serviço\".",
      "Informe nome, duração em minutos e preço.",
      "Clique em \"Salvar\". Para mudar algo depois, use \"Editar\".",
    ],
    dicas: ["A duração define quanto tempo o horário ocupa na Agenda."],
  },
  {
    id: "produtos",
    titulo: "Produtos",
    plano: "Premium",
    serve: "Controlar os produtos que você vende ou usa, com estoque.",
    passos: [
      "Clique em \"Produtos\" e depois em \"Novo produto\".",
      "Informe nome, preço e a quantidade em estoque.",
      "Clique em \"Salvar\". A lista mostra estoque, quantos foram vendidos e o faturamento.",
    ],
    dicas: ["O estoque baixa sozinho a cada venda ou consumo registrado."],
  },
  {
    id: "vendas",
    titulo: "Vendas e Consumo",
    plano: "Premium",
    serve: "Registrar produtos vendidos a clientes ou usados nos atendimentos.",
    passos: [
      "Clique em \"Vendas e Consumo\" e depois em \"Novo lançamento\".",
      "Escolha o tipo: Venda ou Consumo.",
      "Escolha o produto e a quantidade. Se quiser, informe o cliente ou o nome do comprador.",
      "Salve o lançamento.",
    ],
    dicas: ["Use \"Consumo\" para produtos gastos no atendimento, sem venda."],
  },
  {
    id: "financeiro",
    titulo: "Financeiro",
    serve: "Mostrar quanto o negócio faturou, quanto foi pago em comissões e o lucro.",
    passos: [
      "Clique em \"Financeiro\".",
      "Digite o nome e a senha de acesso ao Financeiro e clique em \"Acessar\".",
      "Veja receita total, receita por fonte (serviços e produtos), comissões por profissional e lucro líquido.",
    ],
    dicas: [
      "A senha do Financeiro é separada da senha de entrada no sistema e é criada em Configurações, em \"Acesso ao Financeiro\".",
      "Os valores vêm dos atendimentos finalizados.",
    ],
  },
  {
    id: "whatsapp",
    titulo: "WhatsApp IA",
    plano: "Pro",
    serve: "Atender seus clientes no WhatsApp com uma atendente virtual, a qualquer hora: ela tira dúvidas, mostra os horários livres e marca, remarca ou cancela horários na sua Agenda.",
    passos: [
      "Clique em \"WhatsApp IA\" no menu e depois em \"Conectar meu WhatsApp\".",
      "Abre a janela oficial da Meta (dona do WhatsApp). Entre com a sua conta, escolha o número do negócio e conclua todas as etapas até o final.",
      "Pronto: a tela mostra \"WhatsApp conectado\" com o número e o aviso \"Online\". A atendente já começa a responder as mensagens que chegarem.",
      "Em Configurações, na aba do WhatsApp, dê um nome para a sua atendente virtual (ex.: Ana), confira os serviços e preços e clique em \"Salvar configurações\". O botão \"Sincronizar com configurações\" puxa os dados do seu negócio.",
      "Na página WhatsApp IA você acompanha as \"Conversas\" e as \"Mensagens recentes\" trocadas com os clientes.",
      "O que a atendente faz: pergunta o nome de quem ainda não conhece e reconhece o cliente que já falou antes; consulta os horários livres dos próximos 7 dias conforme o seu horário de funcionamento; marca, remarca e cancela horários direto na Agenda.",
      "Se o cliente mandar áudio, foto, vídeo ou figurinha, ela pede com educação que ele escreva a mensagem.",
    ],
    dicas: [
      "Use um número de WhatsApp Business do próprio negócio, nunca o seu número pessoal. Você pode continuar usando o aplicativo WhatsApp Business no celular normalmente.",
      "Abra o aplicativo WhatsApp Business pelo menos uma vez a cada 14 dias. Se ficar mais tempo fechado, a conexão é interrompida.",
      "Se a conexão falhar ou aparecer \"WhatsApp desconectado\", clique de novo em \"Conectar meu WhatsApp\" e vá até a última etapa da janela da Meta. Se continuar, fale com o suporte.",
      "Quando o cliente pedir para falar com uma pessoa, responda você mesmo pelo aplicativo WhatsApp Business. A atendente não transfere a conversa sozinha.",
      "Mantenha o horário de funcionamento e a lista de serviços sempre atualizados: é com eles que a atendente responde e oferece horários.",
      "Seus dados de login da Meta não passam pelo ProGestão+.",
    ],
  },
  {
    id: "lembretes",
    titulo: "Lembretes automáticos",
    serve: "Avisar o cliente pelo WhatsApp antes do horário marcado, para ele não esquecer.",
    passos: [
      "Vá em Configurações, no bloco \"Lembretes automáticos por WhatsApp\".",
      "Ligue a opção \"Enviar lembretes\".",
      "Escolha a antecedência (quantas horas antes do horário o lembrete sai).",
      "O cliente recebe a mensagem e pode confirmar ou cancelar pelos botões. A resposta aparece na Agenda.",
    ],
    dicas: [
      "Cada plano tem um limite mensal de lembretes: Básico até 100, Pro até 300 e Premium até 600.",
      "O cliente precisa ter telefone com WhatsApp no cadastro. Se ele responder SAIR, deixa de receber.",
      "Os lembretes funcionam em todos os planos e não dependem de conectar o seu número no WhatsApp IA: eles saem pelo número oficial do ProGestão+.",
    ],
  },
  {
    id: "planos",
    titulo: "Planos e pagamento",
    serve: "Escolher seu plano e manter o acesso em dia.",
    passos: [
      "Clique em \"Planos\" no menu e escolha Básico, Pro ou Premium (\"Assinar\" ou \"Trocar plano\").",
      "Escolha a forma de pagamento: Pix (mensal) ou Cartão (assinatura automática).",
      "No Pix, pague o código mostrado na tela. A confirmação aparece sozinha em instantes.",
      "No cartão, você é levado para a página de pagamento e depois volta ao sistema.",
    ],
    dicas: [
      "Básico: o essencial, até 2 profissionais. Pro: até 4 profissionais e WhatsApp IA. Premium: profissionais ilimitados, Produtos e Vendas e Consumo.",
      "O acesso vale até as 23:59 (horário de Brasília) do dia do vencimento.",
      "Quando vence, o sistema fica bloqueado até a renovação. Para renovar, basta pagar pela própria tela de aviso ou em Planos.",
      "Quem paga com Pix recebe um aviso na véspera e no dia do vencimento.",
    ],
  },
  {
    id: "configuracoes",
    titulo: "Configurações",
    serve: "Ajustar as informações gerais do seu negócio.",
    passos: [
      "Em \"Dados do negócio\", preencha nome, telefone e endereço e clique em \"Salvar alterações\".",
      "Em \"Logo da empresa\", envie a imagem da sua marca. Ela aparece no menu lateral.",
      "Em \"Horário de funcionamento\", defina os horários de cada dia (ou marque como fechado).",
      "Em \"Lembretes automáticos por WhatsApp\", ligue os lembretes e escolha a antecedência.",
      "Em \"Acesso ao Financeiro\", crie ou troque a senha do Financeiro e clique em \"Salvar acesso\".",
      "Em \"Alterar senha\", informe a senha atual, a nova senha duas vezes e clique em \"Alterar senha\".",
    ],
    dicas: [
      "Ao alterar a senha de entrada, os outros aparelhos conectados são desconectados. A senha do Financeiro não muda.",
    ],
  },
  {
    id: "faq",
    titulo: "Perguntas frequentes",
    serve: "Respostas rápidas para as dúvidas mais comuns.",
    passos: [
      "Esqueci minha senha: na tela de login, clique em \"Esqueci minha senha\", informe seu e-mail e siga o link que chegar.",
      "Como mudar de plano: vá em \"Planos\" e clique em \"Trocar plano\" no plano desejado.",
      "Como ligar o atendimento pelo WhatsApp: no plano Pro ou Premium, abra \"WhatsApp IA\" e clique em \"Conectar meu WhatsApp\". Veja a seção \"WhatsApp IA\".",
      "Qual a diferença entre lembretes e WhatsApp IA: os lembretes avisam o cliente antes do horário; o WhatsApp IA conversa com o cliente e marca, remarca ou cancela horários.",
      "Como falar com o suporte: veja a seção \"Precisa de ajuda?\" no final desta página.",
      "Meus dados estão seguros: sim. Cada negócio só enxerga os próprios dados, e o Financeiro tem uma senha extra.",
    ],
    dicas: ["Se a dúvida continuar, fale com o nosso suporte."],
  },
];

const Manual = () => {
  const navigate = useNavigate();
  const [abertas, setAbertas] = useState<string[]>([]);

  const irPara = (id: string) => {
    setAbertas((a) => (a.includes(id) ? a : [...a, id]));
    setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  };

  const topo = () => document.getElementById("manual-topo")?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="max-w-4xl mx-auto space-y-6" id="manual-topo">
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-full bg-primary/15 flex items-center justify-center">
          <BookOpen className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-foreground">Manual de uso</h1>
          <p className="text-sm text-muted-foreground">Tudo o que você precisa saber para usar o ProGestão+.</p>
        </div>
      </div>

      <nav className="sticky top-0 z-10 rounded-lg border border-border bg-card p-3 shadow-sm" aria-label="Índice">
        <div className="md:hidden">
          <Select onValueChange={irPara}>
            <SelectTrigger className="border-2"><SelectValue placeholder="Ir para um assunto" /></SelectTrigger>
            <SelectContent>
              {SECOES.map((s, i) => (
                <SelectItem key={s.id} value={s.id}>{i + 1}. {s.titulo}</SelectItem>
              ))}
              <SelectItem value="ajuda">Precisa de ajuda?</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="hidden md:flex flex-wrap gap-2">
          {SECOES.map((s, i) => (
            <button key={s.id} onClick={() => irPara(s.id)} className="text-xs px-2.5 py-1 rounded-md bg-muted text-foreground hover:bg-primary/15 hover:text-primary">
              {i + 1}. {s.titulo}
            </button>
          ))}
          <button onClick={() => irPara("ajuda")} className="text-xs px-2.5 py-1 rounded-md bg-primary/15 text-primary">
            Precisa de ajuda?
          </button>
        </div>
      </nav>

      <Accordion type="multiple" value={abertas} onValueChange={setAbertas} className="space-y-3">
        {SECOES.map((s, i) => (
          <AccordionItem key={s.id} value={s.id} id={s.id} className="scroll-mt-24 rounded-lg border border-border bg-card px-4 shadow-sm">
            <AccordionTrigger className="text-left text-foreground hover:no-underline">
              <span className="flex items-center gap-2 flex-wrap">
                <span>{i + 1}. {s.titulo}</span>
                {s.plano && <Badge variant="outline" className="text-[10px] border-primary/40 text-primary">Plano {s.plano}</Badge>}
              </span>
            </AccordionTrigger>
            <AccordionContent className="space-y-4 pb-5">
              <div>
                <h3 className="text-sm font-semibold text-foreground">Para que serve</h3>
                <p className="text-sm text-muted-foreground mt-1">{s.serve}</p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-foreground">Passo a passo</h3>
                <ol className="list-decimal pl-5 mt-1 space-y-1 text-sm text-muted-foreground">
                  {s.passos.map((p, k) => <li key={k}>{p}</li>)}
                </ol>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-foreground">Dicas</h3>
                <ul className="list-disc pl-5 mt-1 space-y-1 text-sm text-muted-foreground">
                  {s.dicas.map((d, k) => <li key={k}>{d}</li>)}
                </ul>
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      <section id="ajuda" className="scroll-mt-24 rounded-lg border-2 border-primary/40 bg-primary/5 p-6 text-center space-y-3">
        <LifeBuoy className="h-8 w-8 text-primary mx-auto" />
        <h2 className="text-xl font-bold text-foreground">Precisa de ajuda?</h2>
        <p className="text-sm text-foreground">Nosso suporte está pronto para te atender</p>
        <div className="text-sm text-muted-foreground space-y-1">
          <p className="flex items-center justify-center gap-2"><MessageCircle className="h-4 w-4 text-primary" /> WhatsApp: {SUPORTE.whatsappExibicao}</p>
          <p className="flex items-center justify-center gap-2"><Mail className="h-4 w-4 text-primary" /> E-mail: {SUPORTE.email}</p>
          <p className="flex items-center justify-center gap-2"><Clock className="h-4 w-4 text-primary" /> {SUPORTE.horario}</p>
          <p>{SUPORTE.foraHorario}</p>
        </div>
        <div className="flex flex-wrap justify-center gap-2">
          <Button asChild><a href={SUPORTE.whatsappLink} target="_blank" rel="noopener noreferrer">Falar no WhatsApp</a></Button>
          <Button asChild variant="outline"><a href={SUPORTE.emailLink}>Enviar e-mail</a></Button>
          <Button variant="outline" onClick={() => navigate("/suporte")}>Ir para o suporte</Button>
        </div>
      </section>

      <div className="flex justify-center pb-6">
        <Button variant="outline" onClick={topo}><ArrowUp className="h-4 w-4 mr-2" /> Voltar ao topo</Button>
      </div>
    </div>
  );
};

export default Manual;
