import { Mail, MessageCircle, Users } from "lucide-react";

export default function Contact() {
  return (
    <main className="min-h-screen bg-background px-4 py-16">
      <div className="mx-auto max-w-4xl">
        <span className="font-semibold text-primary">
          CONECTA PROFISSIONAIS
        </span>

        <h1 className="mb-8 mt-3 text-4xl font-bold text-foreground md:text-5xl">
          Entre em contato
        </h1>

        <section className="space-y-8 rounded-xl border border-border bg-card p-6 shadow-sm md:p-10">
          <p className="text-lg leading-relaxed text-muted-foreground">
            A plataforma foi desenvolvida para aproximar pessoas
            que procuram serviços de profissionais de diferentes áreas.
          </p>

          <div className="flex items-start gap-4">
            <Users className="mt-1 h-6 w-6 shrink-0 text-primary" />
            <div>
              <h2 className="font-bold">Encontre um profissional</h2>
              <p className="text-muted-foreground">
                Acesse a página inicial e utilize a pesquisa e os filtros
                para encontrar profissionais por nome, categoria ou cidade.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <MessageCircle className="mt-1 h-6 w-6 shrink-0 text-primary" />
            <div>
              <h2 className="font-bold">Canais de contato</h2>
              <p className="text-muted-foreground">
                Os perfis apresentam opções demonstrativas de contato
                direto com os profissionais cadastrados no catálogo.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <Mail className="mt-1 h-6 w-6 shrink-0 text-primary" />
            <div>
              <h2 className="font-bold">Projeto acadêmico</h2>
              <p className="text-muted-foreground">
                Este sistema foi desenvolvido como projeto acadêmico.
                Os profissionais e dados apresentados são fictícios,
                portanto os contatos não devem ser utilizados como canais reais.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
