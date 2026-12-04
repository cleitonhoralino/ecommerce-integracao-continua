# Conecta Profissionais — Qualidade de Software e CI/CD

## 1. Sobre o projeto

O **Conecta Profissionais** é uma aplicação web desenvolvida como atividade final da disciplina de Integração Contínua, do curso de Engenharia de Software da Universidade Tecnológica Federal do Paraná (UTFPR).

A aplicação tem como objetivo conectar pessoas a profissionais e prestadores de serviços, permitindo consultar profissionais por nome, categoria, cidade e área de atuação.

O projeto utiliza uma aplicação React existente como base, que foi adaptada para atender à proposta da atividade. Além do desenvolvimento da interface, o trabalho concentra-se na aplicação de práticas de qualidade de software, testes automatizados, análise de segurança, integração contínua e publicação da aplicação.

## 2. Funcionalidades da aplicação

- Catálogo de profissionais e prestadores de serviços.
- Pesquisa por nome, profissão e descrição.
- Filtros por categoria e cidade.
- Ordenação dos resultados.
- Destaque para profissionais patrocinados.
- Exibição de informações, serviços e avaliações demonstrativas.
- Acesso ao contato do profissional pelo WhatsApp.
- Páginas institucionais Sobre e Contato.

**Observação:** os profissionais e dados apresentados são fictícios e utilizados exclusivamente para demonstração acadêmica.

## 3. Tecnologias utilizadas

- React
- TypeScript
- Vite
- Tailwind CSS
- Node.js
- Vitest
- ESLint
- pnpm
- Git e GitHub
- GitHub Actions
- CodeQL
- Gitleaks
- Cloudflare Pages

## 4. Estrutura e versionamento

O código-fonte está organizado em um repositório GitHub:

https://github.com/cleitonhoralino/ecommerce-integracao-continua

A branch principal utilizada é a `main`.

O versionamento é realizado por meio de commits com mensagens descritivas, identificando as alterações e melhorias implementadas no projeto.

As alterações na branch main são protegidas por regras do GitHub: exigência de Pull Request, aprovação das verificações obrigatórias do pipeline de CI, atualização da branch de destino e resolução das conversas antes do merge.

Também foi configurado um workflow para executar verificações em eventos de `push` e `pull_request` nas branches `main` e `master`.

## 5. Integração contínua — GitHub Actions

O pipeline de integração contínua está localizado em:

`.github/workflows/ci.yml`

O workflow é executado automaticamente em alterações enviadas ao repositório e em solicitações de integração, além de permitir execução manual.

As etapas implementadas são:

1. Checkout do código-fonte.
2. Configuração do pnpm.
3. Configuração do Node.js.
4. Instalação das dependências.
5. Análise estática de código com ESLint.
6. Inicialização da análise CodeQL.
7. Verificação de tipos com TypeScript.
8. Execução dos testes automatizados.
9. Execução dos testes com cobertura.
10. Auditoria de dependências.
11. Verificação de segredos expostos com Gitleaks.
12. Análise estática de segurança com CodeQL.
13. Geração do build de produção.
14. Armazenamento do artefato gerado.

O pipeline foi executado com sucesso no GitHub Actions.

## 6. Testes automatizados e cobertura

Os testes foram desenvolvidos utilizando o Vitest.

Atualmente, existem **14 testes automatizados**, distribuídos em dois arquivos:

- `productFilters.test.ts`: 6 testes relacionados aos filtros de produtos existentes na base do projeto.
- `professionalFilters.test.ts`: 8 testes relacionados aos filtros do catálogo de profissionais.

Os testes de filtros de profissionais verificam:

- Pesquisa por texto.
- Pesquisa sem diferenciação de acentuação.
- Filtragem por categoria.
- Filtragem por cidade.
- Combinação de critérios de pesquisa.
- Ordenação crescente e decrescente.
- Retorno de resultados vazios.

A execução dos testes com cobertura apresentou **100% de cobertura de statements, branches, functions e lines nos módulos de filtros avaliados** (`productFilters.ts` e `professionalFilters.ts`).

Esse percentual se refere aos módulos contemplados na configuração de cobertura, e não à aplicação inteira.

## 7. Qualidade e segurança

Foram implementadas verificações automatizadas para melhorar a confiabilidade do projeto.

### Qualidade

- Verificação de tipos com TypeScript.
- Análise estática de código com ESLint.
- Execução automatizada dos testes.
- Análise estática de código com CodeQL.
- Verificação de cobertura dos módulos de filtros.

### Segurança

- Auditoria de dependências com `pnpm audit`.
- Análise estática de segurança utilizando CodeQL.
- Verificação de possíveis segredos expostos no repositório com Gitleaks.
- Utilização de variáveis de ambiente para configurações sensíveis.

A auditoria de dependências identificou vulnerabilidades de baixa e média severidade, sem ocorrências de severidade alta ou crítica no último resultado validado.

## 8. Build e artefato

A geração do build de produção é realizada pelo comando:

```bash
pnpm run build
```

O processo utiliza o Vite para gerar os arquivos da aplicação web e o esbuild para gerar o bundle do servidor.

Os arquivos estáticos destinados à publicação são gerados no diretório:

`dist/public/`

Esse diretório contém os arquivos necessários para disponibilizar a aplicação, incluindo HTML, CSS e JavaScript.

O GitHub Actions armazena os arquivos gerados como um artefato chamado:

`conecta-profissionais-build`

O artefato possui retenção configurada de 15 dias.

## 9. Publicação da aplicação

A aplicação está publicada utilizando o **Cloudflare Pages**, integrado ao repositório GitHub.

**URL pública:**

https://ecommerce-integracao-continua.pages.dev/

Configurações utilizadas:

- Comando de build: `pnpm run build`
- Diretório de saída: `dist/public`
- Branch de produção: `main`

A integração com o GitHub permite que novas alterações enviadas à branch principal acionem automaticamente uma nova publicação no Cloudflare Pages.

A publicação é realizada pela integração do Cloudflare Pages, separadamente do workflow de CI do GitHub Actions.

## 10. Monitoramento da aplicação

Foi criado um segundo workflow:

`.github/workflows/monitoramento.yml`

O monitoramento utiliza o GitHub Actions e possui execução automática a cada seis horas, além de permitir execução manual.

A verificação realiza duas etapas:

1. Consulta a URL pública da aplicação, verificando se a resposta HTTP foi bem-sucedida.
2. Confirma se o conteúdo esperado, com o nome Conecta Profissionais, está presente na página.

O resultado de cada execução fica registrado no GitHub Actions, permitindo acompanhar o sucesso ou a falha da verificação.

O primeiro teste do monitoramento foi concluído com sucesso.

## 11. Como executar o projeto localmente

É necessário ter Node.js e pnpm instalados.

Clone o repositório:

```bash
git clone https://github.com/cleitonhoralino/ecommerce-integracao-continua.git
```

Entre na pasta do projeto:

```bash
cd ecommerce-integracao-continua
```

Instale as dependências:

```bash
pnpm install
```

Execute a aplicação em ambiente de desenvolvimento:

```bash
pnpm run dev
```

Execute os testes:

```bash
pnpm test
```

Execute os testes com cobertura:

```bash
pnpm run test:coverage
```

Verifique os tipos TypeScript:

```bash
pnpm run check
```

Gere o build de produção:

```bash
pnpm run build
```

## 12. Considerações finais

O desenvolvimento desta atividade permitiu aplicar, na prática, conceitos de integração contínua, testes automatizados, qualidade de software e segurança.

Além da adaptação da aplicação para um catálogo de profissionais, foram configurados workflows automatizados para validação do código, execução dos testes, análise de segurança, geração e armazenamento do build e monitoramento da disponibilidade da aplicação publicada.

Dessa forma, o projeto demonstra a utilização integrada de ferramentas e práticas importantes para aumentar a confiabilidade e facilitar a manutenção de aplicações de software.

## 13. Autor

**Cleiton Horalino**

Curso de Engenharia de Software — UTFPR
Disciplina: Integração Contínua

## 14. Evidências do projeto

### 14.1 Aplicação publicada

![Aplicação Conecta Profissionais](evidencias/01-aplicacao-publicada.png)

### 14.2 Pipeline de integração contínua

![Pipeline CI com sucesso](evidencias/02-pipeline-ci-sucesso.png)

### 14.3 Testes automatizados e cobertura

![Testes e cobertura](evidencias/03-testes-e-cobertura.png)

### 14.4 Análise de segurança

![Análise de segurança](evidencias/04-analise-de-seguranca.png)

### 14.5 Artefato de build

![Artefato de build](evidencias/05-artefato-build.png)
