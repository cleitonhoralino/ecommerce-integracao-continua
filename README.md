# Conecta Profissionais â€” Qualidade de Software e CI/CD

## 1. Sobre o projeto

O **Conecta Profissionais** Ã© uma aplicaÃ§Ã£o web desenvolvida como atividade final da disciplina de IntegraÃ§Ã£o ContÃ­nua, do curso de Engenharia de Software da Universidade TecnolÃ³gica Federal do ParanÃ¡ (UTFPR).

A aplicaÃ§Ã£o tem como objetivo conectar pessoas a profissionais e prestadores de serviÃ§os, permitindo consultar profissionais por nome, categoria, cidade e Ã¡rea de atuaÃ§Ã£o.

O projeto utiliza uma aplicaÃ§Ã£o React existente como base, que foi adaptada para atender Ã  proposta da atividade. AlÃ©m do desenvolvimento da interface, o trabalho concentra-se na aplicaÃ§Ã£o de prÃ¡ticas de qualidade de software, testes automatizados, anÃ¡lise de seguranÃ§a, integraÃ§Ã£o contÃ­nua e publicaÃ§Ã£o da aplicaÃ§Ã£o.

## 2. Funcionalidades da aplicaÃ§Ã£o

- CatÃ¡logo de profissionais e prestadores de serviÃ§os.
- Pesquisa por nome, profissÃ£o e descriÃ§Ã£o.
- Filtros por categoria e cidade.
- OrdenaÃ§Ã£o dos resultados.
- Destaque para profissionais patrocinados.
- ExibiÃ§Ã£o de informaÃ§Ãµes, serviÃ§os e avaliaÃ§Ãµes demonstrativas.
- Acesso ao contato do profissional pelo WhatsApp.
- PÃ¡ginas institucionais Sobre e Contato.

**ObservaÃ§Ã£o:** os profissionais e dados apresentados sÃ£o fictÃ­cios e utilizados exclusivamente para demonstraÃ§Ã£o acadÃªmica.

## 3. Tecnologias utilizadas

- React
- TypeScript
- Vite
- Tailwind CSS
- Node.js
- Vitest
- pnpm
- Git e GitHub
- GitHub Actions
- CodeQL
- Gitleaks
- Cloudflare Pages

## 4. Estrutura e versionamento

O cÃ³digo-fonte estÃ¡ organizado em um repositÃ³rio GitHub:

https://github.com/cleitonhoralino/ecommerce-integracao-continua

A branch principal utilizada Ã© a `main`.

O versionamento Ã© realizado por meio de commits com mensagens descritivas, identificando as alteraÃ§Ãµes e melhorias implementadas no projeto.

TambÃ©m foi configurado um workflow para executar verificaÃ§Ãµes em eventos de `push` e `pull_request` nas branches `main` e `master`.

## 5. IntegraÃ§Ã£o contÃ­nua â€” GitHub Actions

O pipeline de integraÃ§Ã£o contÃ­nua estÃ¡ localizado em:

`.github/workflows/ci.yml`

O workflow Ã© executado automaticamente em alteraÃ§Ãµes enviadas ao repositÃ³rio e em solicitaÃ§Ãµes de integraÃ§Ã£o, alÃ©m de permitir execuÃ§Ã£o manual.

As etapas implementadas sÃ£o:

1. Checkout do cÃ³digo-fonte.
2. ConfiguraÃ§Ã£o do pnpm.
3. ConfiguraÃ§Ã£o do Node.js.
4. InstalaÃ§Ã£o das dependÃªncias.
5. InicializaÃ§Ã£o da anÃ¡lise CodeQL.
6. VerificaÃ§Ã£o de tipos com TypeScript.
7. ExecuÃ§Ã£o dos testes automatizados.
8. ExecuÃ§Ã£o dos testes com cobertura.
9. Auditoria de dependÃªncias.
10. VerificaÃ§Ã£o de segredos expostos com Gitleaks.
11. AnÃ¡lise estÃ¡tica de seguranÃ§a com CodeQL.
12. GeraÃ§Ã£o do build de produÃ§Ã£o.
13. Armazenamento do artefato gerado.

O pipeline foi executado com sucesso no GitHub Actions.

## 6. Testes automatizados e cobertura

Os testes foram desenvolvidos utilizando o Vitest.

Atualmente, existem **14 testes automatizados**, distribuÃ­dos em dois arquivos:

- `productFilters.test.ts`: 6 testes relacionados aos filtros de produtos existentes na base do projeto.
- `professionalFilters.test.ts`: 8 testes relacionados aos filtros do catÃ¡logo de profissionais.

Os testes de filtros de profissionais verificam:

- Pesquisa por texto.
- Pesquisa sem diferenciaÃ§Ã£o de acentuaÃ§Ã£o.
- Filtragem por categoria.
- Filtragem por cidade.
- CombinaÃ§Ã£o de critÃ©rios de pesquisa.
- OrdenaÃ§Ã£o crescente e decrescente.
- Retorno de resultados vazios.

A execuÃ§Ã£o dos testes com cobertura apresentou **100% de cobertura de statements, branches, functions e lines nos mÃ³dulos de filtros avaliados** (`productFilters.ts` e `professionalFilters.ts`).

Esse percentual se refere aos mÃ³dulos contemplados na configuraÃ§Ã£o de cobertura, e nÃ£o Ã  aplicaÃ§Ã£o inteira.

## 7. Qualidade e seguranÃ§a

Foram implementadas verificaÃ§Ãµes automatizadas para melhorar a confiabilidade do projeto.

### Qualidade

- VerificaÃ§Ã£o de tipos com TypeScript.
- ExecuÃ§Ã£o automatizada dos testes.
- AnÃ¡lise estÃ¡tica de cÃ³digo com CodeQL.
- VerificaÃ§Ã£o de cobertura dos mÃ³dulos de filtros.

### SeguranÃ§a

- Auditoria de dependÃªncias com `pnpm audit`.
- AnÃ¡lise estÃ¡tica de seguranÃ§a utilizando CodeQL.
- VerificaÃ§Ã£o de possÃ­veis segredos expostos no repositÃ³rio com Gitleaks.
- UtilizaÃ§Ã£o de variÃ¡veis de ambiente para configuraÃ§Ãµes sensÃ­veis.

A auditoria de dependÃªncias identificou vulnerabilidades de baixa e mÃ©dia severidade, sem ocorrÃªncias de severidade alta ou crÃ­tica no Ãºltimo resultado validado.

## 8. Build e artefato

A geraÃ§Ã£o do build de produÃ§Ã£o Ã© realizada pelo comando:

```bash
pnpm run build
```

O processo utiliza o Vite para gerar os arquivos da aplicaÃ§Ã£o web e o esbuild para gerar o bundle do servidor.

Os arquivos estÃ¡ticos destinados Ã  publicaÃ§Ã£o sÃ£o gerados no diretÃ³rio:

`dist/public/`

Esse diretÃ³rio contÃ©m os arquivos necessÃ¡rios para disponibilizar a aplicaÃ§Ã£o, incluindo HTML, CSS e JavaScript.

O GitHub Actions armazena os arquivos gerados como um artefato chamado:

`conecta-profissionais-build`

O artefato possui retenÃ§Ã£o configurada de 15 dias.

## 9. PublicaÃ§Ã£o da aplicaÃ§Ã£o

A aplicaÃ§Ã£o estÃ¡ publicada utilizando o **Cloudflare Pages**, integrado ao repositÃ³rio GitHub.

**URL pÃºblica:**

https://ecommerce-integracao-continua.pages.dev/

ConfiguraÃ§Ãµes utilizadas:

- Comando de build: `pnpm run build`
- DiretÃ³rio de saÃ­da: `dist/public`
- Branch de produÃ§Ã£o: `main`

A integraÃ§Ã£o com o GitHub permite que novas alteraÃ§Ãµes enviadas Ã  branch principal acionem automaticamente uma nova publicaÃ§Ã£o no Cloudflare Pages.

A publicaÃ§Ã£o Ã© realizada pela integraÃ§Ã£o do Cloudflare Pages, separadamente do workflow de CI do GitHub Actions.

## 10. Monitoramento da aplicaÃ§Ã£o

Foi criado um segundo workflow:

`.github/workflows/monitoramento.yml`

O monitoramento utiliza o GitHub Actions e possui execuÃ§Ã£o automÃ¡tica a cada seis horas, alÃ©m de permitir execuÃ§Ã£o manual.

A verificaÃ§Ã£o realiza duas etapas:

1. Consulta a URL pÃºblica da aplicaÃ§Ã£o, verificando se a resposta HTTP foi bem-sucedida.
2. Confirma se o conteÃºdo esperado, com o nome Conecta Profissionais, estÃ¡ presente na pÃ¡gina.

O resultado de cada execuÃ§Ã£o fica registrado no GitHub Actions, permitindo acompanhar o sucesso ou a falha da verificaÃ§Ã£o.

O primeiro teste do monitoramento foi concluÃ­do com sucesso.

## 11. Como executar o projeto localmente

Ã‰ necessÃ¡rio ter Node.js e pnpm instalados.

Clone o repositÃ³rio:

```bash
git clone https://github.com/cleitonhoralino/ecommerce-integracao-continua.git
```

Entre na pasta do projeto:

```bash
cd ecommerce-integracao-continua
```

Instale as dependÃªncias:

```bash
pnpm install
```

Execute a aplicaÃ§Ã£o em ambiente de desenvolvimento:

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

Gere o build de produÃ§Ã£o:

```bash
pnpm run build
```

## 12. ConsideraÃ§Ãµes finais

O desenvolvimento desta atividade permitiu aplicar, na prÃ¡tica, conceitos de integraÃ§Ã£o contÃ­nua, testes automatizados, qualidade de software e seguranÃ§a.

AlÃ©m da adaptaÃ§Ã£o da aplicaÃ§Ã£o para um catÃ¡logo de profissionais, foram configurados workflows automatizados para validaÃ§Ã£o do cÃ³digo, execuÃ§Ã£o dos testes, anÃ¡lise de seguranÃ§a, geraÃ§Ã£o e armazenamento do build e monitoramento da disponibilidade da aplicaÃ§Ã£o publicada.

Dessa forma, o projeto demonstra a utilizaÃ§Ã£o integrada de ferramentas e prÃ¡ticas importantes para aumentar a confiabilidade e facilitar a manutenÃ§Ã£o de aplicaÃ§Ãµes de software.

## 13. Autor

**Cleiton Horalino**

Curso de Engenharia de Software â€” UTFPR
Disciplina: IntegraÃ§Ã£o ContÃ­nua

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
