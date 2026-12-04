export default function About() {
  return (
    <main className="min-h-screen bg-background px-4 py-16">
      <div className="mx-auto max-w-4xl">
        <span className="font-semibold text-primary">
          CONECTA PROFISSIONAIS
        </span>

        <h1 className="mb-8 mt-3 text-4xl font-bold text-foreground md:text-5xl">
          Sobre a plataforma
        </h1>

        <section className="space-y-6 rounded-xl border border-border bg-card p-6 shadow-sm md:p-10">
          <p className="text-lg leading-relaxed text-muted-foreground">
            O Conecta Profissionais é uma plataforma demonstrativa criada
            para facilitar a busca por profissionais e serviços em
            diferentes áreas de atuação.
          </p>

          <p className="text-lg leading-relaxed text-muted-foreground">
            A proposta é reunir informações em um só lugar, permitindo
            pesquisar por nome, profissão, serviço, categoria e cidade.
            Assim, o usuário consegue encontrar opções de acordo com
            sua necessidade.
          </p>

          <p className="text-lg leading-relaxed text-muted-foreground">
            O projeto apresenta recursos como filtros de pesquisa,
            perfis profissionais, serviços oferecidos e avaliações
            demonstrativas, além de destaques para profissionais.
          </p>

          <p className="text-sm text-muted-foreground">
            Este projeto possui finalidade acadêmica. Os profissionais,
            contatos e dados apresentados são fictícios e utilizados
            apenas para demonstração.
          </p>
        </section>
      </div>
    </main>
  );
}
