

# **Relatório Técnico: Blueprint de Engenharia para o Desenvolvimento Profissional de Aplicações Web Escaláveis**

## **1\. Sumário Executivo: Da Ideia ao Produto Profissional com Inteligência Artificial**

A reformulação de um projeto de aplicativo para personal trainers para se tornar uma aplicação web full-stack profissional e escalável representa um desafio complexo, especialmente para um desenvolvedor solo. O escopo do projeto, que agora abrange Vite para o front-end, Node.js com TypeScript para o back-end, e PostgreSQL com Prisma ORM para o banco de dados, exige uma abordagem meticulosa para garantir a qualidade, a segurança e a capacidade de manutenção a longo prazo. O uso de ferramentas de IA, como o GitHub Copilot Agent, é fundamental nesse cenário, pois a inteligência artificial pode atuar como um "arquiteto e gerente de projeto virtual," automatizando tarefas repetitivas e garantindo a aplicação de melhores práticas de engenharia de software desde o início.1

O presente relatório detalha uma estratégia abrangente para o desenvolvimento do projeto, baseada em um prompt aprimorado e completo para o GitHub Copilot Agent. A análise técnica subjacente a este prompt identifica as deficiências de prompts anteriores, que tendem a ser superficiais ou ambíguos, e propõe uma estrutura de comando instrucional e contextualizada.3 Essa abordagem capacita o desenvolvedor a traduzir sua visão de negócio em código de produção, permitindo que a IA se encarregue da configuração de ambientes, da integração de testes automatizados, da implementação de pipelines de CI/CD e da auditoria de segurança.6

Os principais benefícios esperados com a adoção deste blueprint são a aceleração significativa do desenvolvimento, a redução de erros e da dívida técnica, a garantia de uma base segura e robusta, e a preparação do projeto para a escalabilidade futura. Ao delegar o trabalho de *boilerplate* e a configuração de ferramentas à IA, o desenvolvedor solo pode concentrar sua energia na lógica de negócio e na experiência do usuário, elevando o projeto a um patamar profissional e sustentável.8

## **2\. Fundamentos Arquiteturais: A Decisão Estratégica do Monorepo**

A escolha da arquitetura de repositório é uma decisão estratégica que molda o fluxo de trabalho de desenvolvimento. Para um projeto full-stack, as opções principais são o *monorepo* (um único repositório que contém o código para múltiplos projetos, como o front-end e o back-end) e o *polyrepo* (múltiplos repositórios, um para cada projeto).10 A análise do cenário do desenvolvedor solo aponta para a escolha do monorepo como a estratégia mais eficaz para maximizar a produtividade e a coerência do projeto.10

A adoção de um monorepo transcende a mera conveniência organizacional; ela atua como um catalisador de produtividade para um único desenvolvedor.10 Em um monorepo, o compartilhamento de código entre o front-end e o back-end, como tipos de TypeScript e interfaces de API, torna-se trivial. Em vez de publicar pacotes separados ou gerenciar dependências cruzadas complexas, o código pode ser referenciado diretamente entre os projetos, garantindo que as definições de dados estejam sempre sincronizadas e evitando erros de incompatibilidade em tempo de execução.10 Essa abordagem é particularmente crítica em uma pilha que utiliza TypeScript no front-end e no back-end, pois a tipagem de dados pode ser unificada, resultando em uma base de código mais segura e previsível.12

Além disso, o monorepo simplifica o fluxo de trabalho de desenvolvimento e a gestão de versões. Uma única alteração que afete tanto o front-end quanto o back-end pode ser encapsulada em um único Pull Request (PR), o que simplifica a revisão e a implantação.14 Isso é uma vantagem substancial em comparação com o modelo polyrepo, onde alterações interdependentes exigem múltiplos PRs em repositórios distintos, um processo que pode se tornar tedioso e propenso a erros. A capacidade de ter um pipeline de CI/CD consolidado também é um benefício crucial, pois a automação para todo o projeto pode ser definida em um único arquivo, eliminando a duplicação de configurações e facilitando a manutenção.15

Com base nesta análise, a seguinte estrutura de diretórios é recomendada para o projeto:

my-app/  
├── apps/  
│ ├── frontend/ (Frontend com Vite e React)  
│ └── backend/ (Backend com Node.js, Express e TypeScript)  
├── packages/  
│ └── shared-types/ (Tipos e interfaces compartilhados entre o front-end e o back-end)  
├──.github/ (Diretório para os workflows de GitHub Actions)  
├──.gitignore  
└── CopilotInstructions.md (O arquivo central para o prompt da IA)  
Essa estrutura oferece uma clara separação de preocupações (front-end, back-end, código compartilhado) dentro de um único repositório, garantindo um fluxo de trabalho otimizado.16

### **Tabela 1: Vantagens e Desvantagens de Arquiteturas de Repositório para o Desenvolvedor Solo**

| Característica | Monorepo | Polyrepo | Impacto para o Desenvolvedor Solo |
| :---- | :---- | :---- | :---- |
| **Compartilhamento de Código** | ✅ Fácil | ❌ Difícil | **Extremamente alto.** A capacidade de reutilizar tipos e interfaces de API entre o front-end e o back-end em um projeto com TypeScript é crucial para a produtividade e a segurança do código.10 |
| **Gestão de Versões** | ✅ Sincronizada | ❌ Desvinculada | **Alto.** Simplifica o processo de lançamento de novas funcionalidades, pois uma única alteração no back-end e no front-end pode ser entregue em um único Pull Request.14 |
| **Configuração de CI/CD** | ✅ Unificada | ❌ Replicada | **Alto.** Um único pipeline de automação para todo o projeto economiza tempo e reduz a complexidade de manutenção.15 |
| **Controle de Acesso** | ❌ Centralizado | ✅ Granular | **Irrelevante.** A necessidade de controle de acesso granular por equipe ou serviço não se aplica a um desenvolvedor solo.10 |
| **Complexidade de Ferramentas** | ❌ Moderada (com workspaces) | ✅ Simples | **Baixo.** A curva de aprendizado inicial é mínima e o uso de workspaces nativos do NPM ou PNPM simplifica o gerenciamento de dependências e a execução de scripts.10 |

## **3\. Blueprint da Pilha de Tecnologia: Componentes e Justificativas**

A pilha tecnológica escolhida – Vite, Node.js, TypeScript, PostgreSQL e Prisma ORM – é uma combinação robusta e moderna, alinhada com as melhores práticas do setor. Cada componente foi selecionado para maximizar o desempenho, a flexibilidade e a manutenibilidade, elementos essenciais para um projeto profissional e escalável.

### **Frontend com Vite e React**

A escolha do Vite para o front-end com React é baseada na sua eficiência e na experiência de desenvolvimento ágil.19 O Vite oferece um servidor de desenvolvimento ultra-rápido que utiliza a modularização nativa dos navegadores, o que resulta em um

*Hot Module Replacement* (HMR) praticamente instantâneo.20 Para a produção, o Vite utiliza o Rollup, gerando builds otimizadas com

*code-splitting* e *minification* que garantem o desempenho da aplicação final.20

Uma consideração crítica para a configuração full-stack é a comunicação entre o front-end e o back-end durante o desenvolvimento. Para simplificar esse processo, o Vite pode ser configurado para usar um proxy de desenvolvimento, permitindo que o front-end faça requisições de API para a mesma origem, enquanto o servidor de desenvolvimento do Vite redireciona essas requisições para o servidor Node.js que está rodando em uma porta diferente.20 Essa configuração elimina problemas de CORS (

Cross-Origin Resource Sharing) e cria um ambiente de desenvolvimento coeso e sem atritos.

### **Backend com Node.js e TypeScript**

A decisão de utilizar Node.js com TypeScript no back-end oferece a vantagem de ter uma linguagem unificada em todo o *stack*.12 Isso não apenas simplifica o gerenciamento de dependências, mas também permite que o desenvolvedor utilize o mesmo conjunto de habilidades em ambos os lados da aplicação. O TypeScript, em particular, é uma escolha estratégica que eleva a qualidade do código. Sua tipagem estática rigorosa detecta erros em tempo de compilação que seriam difíceis de encontrar em tempo de execução, aumentando a confiabilidade da aplicação e facilitando a refatoração.13 A adoção de uma estrutura de diretórios baseada em responsabilidades (e.g.,

controllers, services, routes, types) desde o início garante que a base de código do back-end permaneça organizada e fácil de escalar.8

### **Banco de Dados: PostgreSQL e a Abordagem Multi-Inquilino com Prisma ORM**

O PostgreSQL é o banco de dados ideal para este projeto, devido à sua reputação de robustez, confiabilidade e extensibilidade.13 Ele não só suporta dados relacionais, mas também oferece recursos avançados para dados não-relacionais, como JSONB, tornando-o uma escolha versátil para a complexidade de um aplicativo de personal trainer.23 A sua arquitetura garante a integridade dos dados e a segurança das transações, um aspecto crítico para uma aplicação que gerencia informações sensíveis de usuários e pagamentos.23

A arquitetura do aplicativo de personal trainer é um caso clássico de multi-tenancy, onde um Personal Trainer (o inquilino) gerencia seus próprios alunos e dados de forma isolada de outros Personal Trainers.24 O material de pesquisa aponta duas abordagens principais para implementar o multi-tenancy: a separação física (bancos de dados separados por inquilino) e a separação lógica (um único banco de dados com uma coluna

tenant\_id em cada tabela).24 Para um desenvolvedor solo, a adoção da separação física introduz uma complexidade de infraestrutura desnecessária, com a necessidade de provisionar e gerenciar múltiplos bancos de dados, o que é um gargalo de agilidade e manutenção. A abordagem da separação lógica, embora exija cuidado na aplicação de filtros de segurança (

WHERE tenant\_id \= '...'), é infinitamente mais simples de gerenciar e escalar no estágio inicial do projeto.24

A escolha do **Prisma ORM** para interagir com o PostgreSQL é uma decisão estratégica para a produtividade a longo prazo.26 Diferente de um query builder como o Knex.js, o Prisma oferece um cliente de banco de dados totalmente tipado que é gerado a partir de um arquivo de esquema (

schema.prisma).26 Isso significa que a IA pode criar e manter a camada de acesso a dados com uma segurança de tipos sem precedentes, eliminando a necessidade de escrever código repetitivo (boilerplate) e reduzindo a chance de erros de dados.26 O Prisma é conhecido por sua excelente experiência de desenvolvimento (

DX), o que o torna ideal para um desenvolvedor solo que busca eficiência.26 Além disso, suas ferramentas como o Prisma Migrate, para gerenciar o versionamento do banco de dados, e o Prisma Studio, para visualização de dados, são inestimáveis para a manutenção do projeto.26

### **Tabela 2: Modelo de Entidades e Relacionamentos (Diagrama ER)**

| Entidade | Atributos Principais | Relacionamentos |
| :---- | :---- | :---- |
| **personal\_trainers** | id, name, email, password\_hash, tenant\_id | 1:N com students e workout\_plans 28 |
| **students** | id, name, email, tenant\_id (foreign key) | N:1 com personal\_trainers, N:M com workout\_plans, 1:N com progress\_tracking |
| **workout\_plans** | id, name, description, created\_by\_trainer\_id (foreign key), tenant\_id (foreign key) | N:M com students, 1:N com exercises 29 |
| **exercises** | id, name, description, video\_url, workout\_plan\_id (foreign key), tenant\_id (foreign key) | N:1 com workout\_plans |
| **progress\_tracking** | id, date, weight, reps, notes, photo\_url (opcional) student\_id (foreign key), tenant\_id (foreign key) | N:1 com students 30 |
| **messages** | id, sender\_id, receiver\_id, content, timestamp, tenant\_id (foreign key) | N:M com users (students e personal\_trainers) |
| **payments** | id, amount, date, status, student\_id (foreign key), trainer\_id (foreign key) | N:1 com students e personal\_trainers 33 |

*Nota:* A coluna tenant\_id é crucial em todas as tabelas de dados de negócio para garantir a segregação lógica de dados entre diferentes Personal Trainers.24

## **4\. O Kit de Ferramentas de Engenharia de Software: Automatizando Qualidade e Segurança**

A construção de uma aplicação profissional vai além da simples escrita de código; ela envolve a integração de ferramentas que automatizam a garantia de qualidade e a segurança. Para um desenvolvedor solo, a automação dessas tarefas é vital para evitar que se tornem gargalos manuais.6

### **Qualidade de Código: ESLint, TypeScript em Modo Estrito e Zod**

O ESLint é uma ferramenta essencial para forçar a consistência do código, identificar padrões problemáticos e evitar bugs.36 Ele pode ser configurado com regras específicas para React e Node.js, garantindo que a base de código siga um padrão unificado, independentemente de quem o escreveu.36

Complementando o ESLint, a ativação do modo estrito do TypeScript ("strict": true no tsconfig.json) garante uma tipagem mais rigorosa, que previne erros comuns relacionados a valores nulos ou indefinidos, entre outros.38 No entanto, a ativação imediata do modo estrito em um projeto existente pode gerar centenas de erros, o que é um obstáculo significativo para a refatoração. O

typescript-strict-plugin oferece uma solução elegante, permitindo a adoção incremental do modo estrito. Com este plugin, o desenvolvedor pode adicionar um comentário @ts-strict-ignore no topo dos arquivos legados, desabilitando o modo estrito para eles temporariamente, enquanto os novos arquivos já são criados com o padrão rigoroso.39 Isso resolve um problema prático da modernização de projetos e permite que o desenvolvedor trabalhe de forma gradual e controlada, sem se sobrecarregar com uma avalanche de erros.39

Para a validação de dados em tempo de execução, o **Zod** é a melhor escolha.40 Ao contrário de bibliotecas como o Yup, que foram criadas em um ecossistema focado em JavaScript, o Zod foi construído com o TypeScript em mente.40 O Zod permite que você defina a validação e o esquema de dados em um único lugar, e ele inferirá automaticamente os tipos de TypeScript a partir disso.40 Essa abordagem elimina a duplicação de esforços e garante a consistência entre a validação de entrada e a tipagem de dados, uma prática essencial para a robustez de qualquer aplicação.40

### **Estratégia de Testes Automatizados**

Testes automatizados são a espinha dorsal de um projeto profissional, proporcionando a confiança necessária para fazer mudanças e refatorações sem introduzir regressões.33 Para esta pilha, o

**Vitest** é a ferramenta de teste recomendada, especialmente pela sua integração nativa com o Vite. Sua velocidade e compatibilidade com o ecossistema Jest facilitam a transição de conhecimento.42

A estratégia de testes deve priorizar os testes de integração. Embora os testes unitários sejam importantes para validar pequenas unidades de código, os testes de integração verificam se as diferentes partes da aplicação (front-end, back-end, banco de dados) funcionam corretamente como um sistema coeso.41 Para um desenvolvedor solo, ter uma suíte de testes de integração robusta proporciona a maior garantia de que as funcionalidades críticas estão operando como esperado após cada alteração.41

### **Auditoria de Segurança: npm audit e Trivy**

A segurança deve ser um pilar desde o início do projeto, e não uma reflexão tardia.46 O

npm audit é uma ferramenta fundamental que analisa as dependências do projeto em busca de vulnerabilidades conhecidas, com base no arquivo package-lock.json e em um banco de dados de ameaças em constante atualização.47 Para automatizar esse processo, pode-se utilizar a ferramenta

audit-ci, que permite configurar o pipeline de CI para falhar se vulnerabilidades críticas ou de alta severidade forem encontradas, garantindo que a segurança seja tratada de forma proativa.44

Para uma camada de segurança mais profunda, o scanner **Trivy** é uma ferramenta poderosa que vai além da simples auditoria de dependências.48 Ele pode verificar vulnerabilidades em imagens de contêiner, configurações de sistema e arquivos de projeto, oferecendo uma visibilidade de segurança mais abrangente para a aplicação.48 A integração do

Trivy no pipeline de CI/CD garante que cada nova versão do software seja submetida a uma auditoria de segurança rigorosa antes de ser implantada.

### **Tabela 3: Configuração Essencial de Ferramentas de Engenharia**

| Ferramenta | Ação de Configuração | Justificativa |
| :---- | :---- | :---- |
| **ESLint** | Configurar regras para Node.js, React e TypeScript. | Garante a consistência e a qualidade do código.36 |
| **TypeScript** | Ativar o modo estrito ("strict": true) e configurar o typescript-strict-plugin. | Aumenta a segurança e a previsibilidade do código, permitindo a adoção incremental.38 |
| **Zod** | Definir schemas de validação para dados de entrada (APIs, formulários). | Garante a validação de dados em tempo de execução e a inferência de tipos em TypeScript, eliminando a duplicação.40 |
| **Vitest** | Adicionar scripts de teste e configurar o Vitest para rodar testes. | Oferece velocidade e integração com o ecossistema Vite, ideal para testes de integração.42 |
| **audit-ci** | Definir o nível de severidade para falha do CI (high, critical). | Automatiza a auditoria de vulnerabilidades em dependências, garantindo que a segurança seja priorizada.44 |
| **Trivy** | Adicionar um passo para escanear o código no pipeline de CI/CD. | Proporciona uma camada de segurança adicional, auditando arquivos e configurações do projeto.48 |

## **5\. Automação e Otimização: O Poder do CI/CD com GitHub Actions**

Um pipeline de CI/CD (Integração Contínua e Entrega/Implantação Contínua) é indispensável para um projeto profissional, pois automatiza o processo de construção, teste e implantação do software.6 A automação reduz erros humanos, garante que o código esteja sempre em um estado "deployável" e permite uma entrega de funcionalidades mais rápida e segura.6 Para o monorepo, a estratégia de CI/CD deve ser otimizada para evitar a reconstrução de toda a aplicação a cada alteração.

O GitHub Actions é uma solução de CI/CD nativa do GitHub que se integra perfeitamente com o monorepo.48 Para otimizar o pipeline, é recomendável o uso de

path-based triggers (gatilhos baseados em caminhos).7 Essa abordagem permite que o pipeline execute apenas as tarefas relevantes para os arquivos alterados.50 Por exemplo, uma mudança no diretório

apps/frontend/ acionaria apenas os trabalhos de CI/CD relacionados ao front-end, enquanto uma alteração em apps/backend/ executaria os trabalhos do back-end. Isso economiza tempo de processamento e recursos, tornando o fluxo de trabalho mais eficiente.7

O pipeline de CI/CD para o projeto deve incluir os seguintes estágios:

1. **checkout**: Baixa o código do repositório.  
2. **install\_dependencies**: Instala as dependências de todo o monorepo, com *caching* para otimizar execuções futuras.  
3. **lint**: Executa o ESLint e a verificação de tipos do TypeScript para garantir a qualidade do código.20  
4. **audit\_security**: Roda o npm audit com audit-ci e o scanner Trivy para verificar vulnerabilidades em dependências e em todo o código-fonte.48  
5. **build**: Compila o front-end com Vite e o back-end com TypeScript.  
6. **test**: Executa a suíte de testes automatizados (unitários e de integração) com o Vitest.51  
7. **deploy**: Se todos os estágios anteriores forem bem-sucedidos, envia a versão mais recente para o ambiente de produção.

## **6\. O Prompt Aprimorado: O Blueprint para o GitHub Copilot Agent**

O prompt anterior provavelmente falhou por ser muito vago, uma falha comum ao interagir com modelos de IA.3 Para que o Copilot Agent atue de forma eficaz, ele precisa de contexto claro, instruções granulares e um fluxo de trabalho definido.52 Um prompt eficaz é um comando instrucional que guia a IA passo a passo, como um gerente de projeto experiente.3

A abordagem a seguir propõe o uso de um arquivo de contexto, CopilotInstructions.md, na raiz do projeto. Este arquivo servirá como o "cérebro" da aplicação para a IA, fornecendo todas as informações e regras do projeto.2 Após a configuração inicial, o desenvolvedor pode interagir com o Copilot Agent de forma incremental, referenciando o arquivo de contexto.52

**Conteúdo do Arquivo CopilotInstructions.md**

\# Blueprint de Engenharia para Aplicação de Personal Trainer

\#\# Objetivo do Projeto  
Construir uma aplicação full-stack web profissional e escalável para personal trainers. A aplicação permitirá que um personal trainer (o "inquilino") gerencie seus alunos, crie planos de treino, acompanhe o progresso e se comunique com os alunos.

\#\# Pilha de Tecnologia  
\- \*\*Front-end:\*\* Vite com React e TypeScript.  
\- \*\*Back-end:\*\* Node.js com Express e TypeScript.  
\- \*\*Banco de Dados:\*\* PostgreSQL.  
\- \*\*ORM:\*\* Prisma ORM.  
\- \*\*Validação:\*\* Zod.

\#\# Arquitetura  
\- \*\*Repositório:\*\* Monorepo.  
\- \*\*Estrutura:\*\* \`apps/frontend\`, \`apps/backend\`, \`packages/shared-types\`.  
\- \*\*Multi-tenancy:\*\* Abordagem de separação lógica de dados, com a coluna \`tenant\_id\` em todas as tabelas de negócio.

\#\# Ferramentas de Engenharia  
\- \*\*Qualidade de Código:\*\* ESLint e TypeScript em modo estrito.  
\- \*\*Testes:\*\* Vitest para testes unitários e de integração.  
\- \*\*Auditoria de Segurança:\*\* \`npm audit\` e \`Trivy\`.  
\- \*\*CI/CD:\*\* GitHub Actions com gatilhos baseados em caminhos.

\#\# Modelo de Dados  
\- \*\*personal\_trainers:\*\* \`id\`, \`name\`, \`email\`, \`password\_hash\`, \`tenant\_id\`.  
\- \*\*students:\*\* \`id\`, \`name\`, \`email\`, \`tenant\_id\` (fk).  
\- \*\*workout\_plans:\*\* \`id\`, \`name\`, \`description\`, \`created\_by\_trainer\_id\` (fk), \`tenant\_id\` (fk).  
\- \*\*exercises:\*\* \`id\`, \`name\`, \`description\`, \`video\_url\`, \`workout\_plan\_id\` (fk), \`tenant\_id\` (fk).  
\- \*\*progress\_tracking:\*\* \`id\`, \`date\`, \`weight\`, \`reps\`, \`notes\`, \`photo\_url\`, \`student\_id\` (fk), \`tenant\_id\` (fk).  
\- \*\*messages:\*\* \`id\`, \`sender\_id\`, \`receiver\_id\`, \`content\`, \`timestamp\`, \`tenant\_id\` (fk).  
\- \*\*payments:\*\* \`id\`, \`amount\`, \`date\`, \`status\`, \`student\_id\` (fk), \`trainer\_id\` (fk).

### **Prompt Modelo Detalhado (Pronto para Uso)**

O prompt que você deve enviar para o Copilot Agent para a primeira etapa do projeto seria o seguinte. Note que ele é curto e direto, pois o contexto principal está no arquivo CopilotInstructions.md.

"Aja como um Engenheiro de Software Sênior. Com base nas instruções e arquitetura detalhadas no arquivo CopilotInstructions.md que está na raiz do meu projeto, comece a configuração do ambiente. Primeiro, crie a estrutura de diretórios para um monorepo full-stack com os diretórios apps/frontend, apps/backend, e packages/shared-types. Em seguida, inicialize um projeto Vite com React e TypeScript em apps/frontend, e um projeto Node.js com TypeScript e Express em apps/backend. Certifique-se de configurar o package.json de nível superior para usar workspaces. Por fim, crie os arquivos de configuração .gitignore, tsconfig.json (na raiz e em cada app), e .eslintrc.js para o monorepo, ativando o modo estrito do TypeScript e configurando o ESLint." 52

Este prompt inicial irá configurar toda a infraestrutura base do seu projeto. A partir daí, você poderá seguir o plano de sprints sugerido anteriormente, pedindo para a IA construir cada módulo, sempre referenciando as instruções do arquivo CopilotInstructions.md.

Este relatório atualizado, com a adoção de tecnologias e práticas modernas, coloca o seu projeto em um caminho mais sólido e profissional para o sucesso a longo prazo.

#### **Referências citadas**

1. 7 Prompts de IA para Dominar o Gerenciamento de Projetos \- Forbes Brasil, acessado em agosto 19, 2025, [https://forbes.com.br/forbes-tech/2025/05/7-prompts-de-ia-para-dominar-o-gerenciamento-de-projetos/](https://forbes.com.br/forbes-tech/2025/05/7-prompts-de-ia-para-dominar-o-gerenciamento-de-projetos/)  
2. From prompt to production: Building a landing page with Copilot agent mode, acessado em agosto 19, 2025, [https://github.blog/ai-and-ml/github-copilot/from-prompt-to-production-building-a-landing-page-with-copilot-agent-mode/](https://github.blog/ai-and-ml/github-copilot/from-prompt-to-production-building-a-landing-page-with-copilot-agent-mode/)  
3. Como escrever prompts de IA de forma eficaz? Um guia e modelo para escrever prompts de IA \- Latenode, acessado em agosto 19, 2025, [https://latenode.com/pt-br/blog/how-to-write-ai-prompts](https://latenode.com/pt-br/blog/how-to-write-ai-prompts)  
4. AI Prompts: Guia Essencial com Tipos & Melhores Práticas \[2025\] \- Guru, acessado em agosto 19, 2025, [https://www.getguru.com/pt/reference/ai-prompts](https://www.getguru.com/pt/reference/ai-prompts)  
5. Engenharia de Prompts: Criando Interações Inteligentes com Modelos de IA \- DIO, acessado em agosto 19, 2025, [https://www.dio.me/articles/engenharia-de-prompts-criando-interacoes-inteligentes-com-modelos-de-ia-4acc437e73e6](https://www.dio.me/articles/engenharia-de-prompts-criando-interacoes-inteligentes-com-modelos-de-ia-4acc437e73e6)  
6. What is a CI/CD pipeline? \- Red Hat, acessado em agosto 26, 2025, [https://www.redhat.com/en/topics/devops/what-cicd-pipeline](https://www.redhat.com/en/topics/devops/what-cicd-pipeline)  
7. How to implement CI/CD strategies for monorepos \- Graphite, acessado em agosto 26, 2025, [https://graphite.dev/guides/implement-cicd-strategies-monorepos](https://graphite.dev/guides/implement-cicd-strategies-monorepos)  
8. Setting Up a Node.js and Express Backend with TypeScript: A Comprehensive Guide | by Vihanga Mallawaarachchi | Medium, acessado em agosto 26, 2025, [https://medium.com/@vihangamallawaarachchi.dev/setting-up-a-node-js-and-express-backend-with-typescript-a-comprehensive-guide-b15fad5c803c](https://medium.com/@vihangamallawaarachchi.dev/setting-up-a-node-js-and-express-backend-with-typescript-a-comprehensive-guide-b15fad5c803c)  
9. Faculdade de Tecnologia de São Paulo, acessado em agosto 19, 2025, [https://ric.cps.sp.gov.br/bitstream/123456789/14368/1/ads\_2023\_1\_alexandrejosedesousa\_selecaodestacksparaaplicacoesweb.pdf](https://ric.cps.sp.gov.br/bitstream/123456789/14368/1/ads_2023_1_alexandrejosedesousa_selecaodestacksparaaplicacoesweb.pdf)  
10. Monorepo vs Polyrepo: Choosing the Right Structure for Your MERN Stack Project, acessado em agosto 19, 2025, [https://dev.to/saiful7778/monorepo-vs-polyrepo-choosing-the-right-structure-for-your-mern-stack-project-nfj](https://dev.to/saiful7778/monorepo-vs-polyrepo-choosing-the-right-structure-for-your-mern-stack-project-nfj)  
11. Monorepo vs. polyrepo: architecture for source code management (SCM) version control systems (VCS) \- GitHub, acessado em agosto 19, 2025, [https://github.com/joelparkerhenderson/monorepo-vs-polyrepo](https://github.com/joelparkerhenderson/monorepo-vs-polyrepo)  
12. Starting on a web application — React, Node, GraphQL, Postgres, Typescript | by Jyoti Puri, acessado em agosto 19, 2025, [https://medium.com/@jyotipuri/starting-on-a-web-application-react-node-graphql-postgres-typescript-9601bdef321a](https://medium.com/@jyotipuri/starting-on-a-web-application-react-node-graphql-postgres-typescript-9601bdef321a)  
13. O que é PostgreSQL? \- IBM, acessado em agosto 19, 2025, [https://www.ibm.com/br-pt/think/topics/postgresql](https://www.ibm.com/br-pt/think/topics/postgresql)  
14. Como pedir para o Copilot criar uma pull request \- GitHub Docs, acessado em agosto 19, 2025, [https://docs.github.com/pt/copilot/how-tos/use-copilot-agents/coding-agent/create-a-pr](https://docs.github.com/pt/copilot/how-tos/use-copilot-agents/coding-agent/create-a-pr)  
15. CI/CD for our Fullstack Project with Jenkins(Basics) | by manojkumar \- Medium, acessado em agosto 26, 2025, [https://medium.com/@akulamanojkumar988/ci-cd-for-our-fullstack-project-with-jenkins-basics-bb33f51f3e56](https://medium.com/@akulamanojkumar988/ci-cd-for-our-fullstack-project-with-jenkins-basics-bb33f51f3e56)  
16. How to organise file structure of backend and frontend in MERN \- Stack Overflow, acessado em agosto 26, 2025, [https://stackoverflow.com/questions/51126472/how-to-organise-file-structure-of-backend-and-frontend-in-mern](https://stackoverflow.com/questions/51126472/how-to-organise-file-structure-of-backend-and-frontend-in-mern)  
17. Monorepo or Polyrepo \- NX Dev, acessado em agosto 26, 2025, [https://nx.dev/concepts/decisions/overview](https://nx.dev/concepts/decisions/overview)  
18. Monorepo or Polyrepo for Microservices in Express \+ NestJS? : r/node \- Reddit, acessado em agosto 26, 2025, [https://www.reddit.com/r/node/comments/1lh3e6w/monorepo\_or\_polyrepo\_for\_microservices\_in\_express/](https://www.reddit.com/r/node/comments/1lh3e6w/monorepo_or_polyrepo_for_microservices_in_express/)  
19. A Step-by-Step Guide to Setting Up a Node.js Project with TypeScript \- DEV Community, acessado em agosto 26, 2025, [https://dev.to/pabath99/a-step-by-step-guide-to-setting-up-a-nodejs-project-with-typescript-4dn2](https://dev.to/pabath99/a-step-by-step-guide-to-setting-up-a-nodejs-project-with-typescript-4dn2)  
20. Backend Integration \- Vite, acessado em agosto 26, 2025, [https://vite.dev/guide/backend-integration](https://vite.dev/guide/backend-integration)  
21. How to Set Up React \+ Vite Frontend with Node \+ Express Backend? : r/reactjs \- Reddit, acessado em agosto 26, 2025, [https://www.reddit.com/r/reactjs/comments/1jjfo1o/how\_to\_set\_up\_react\_vite\_frontend\_with\_node/](https://www.reddit.com/r/reactjs/comments/1jjfo1o/how_to_set_up_react_vite_frontend_with_node/)  
22. O que é PostgreSQL? Explicação sobre bancos de dados \- Google Cloud, acessado em agosto 19, 2025, [https://cloud.google.com/discover/what-is-postgresql?hl=pt-BR](https://cloud.google.com/discover/what-is-postgresql?hl=pt-BR)  
23. O que é PostgreSQL? \- Microsoft Azure, acessado em agosto 19, 2025, [https://azure.microsoft.com/pt-br/resources/cloud-computing-dictionary/what-is-postgresql](https://azure.microsoft.com/pt-br/resources/cloud-computing-dictionary/what-is-postgresql)  
24. Multi Tenancy in Node.js: Architecture, Benefits & Implementation Guide \- Blueflame Labs, acessado em agosto 19, 2025, [https://www.theblueflamelabs.com/insights/multi-tenant-application-on-node-js/](https://www.theblueflamelabs.com/insights/multi-tenant-application-on-node-js/)  
25. Basics of Multi tenant Node.js and PostgreSQL \- ClickIT, acessado em agosto 19, 2025, [https://www.clickittech.com/software-development/multi-tenant-node-js/](https://www.clickittech.com/software-development/multi-tenant-node-js/)  
26. Knex vs Prisma: Choosing the Right JavaScript ORM | Better Stack Community, acessado em agosto 26, 2025, [https://betterstack.com/community/guides/scaling-nodejs/knex-vs-prisma/](https://betterstack.com/community/guides/scaling-nodejs/knex-vs-prisma/)  
27. prisma vs typeorm vs knex vs sequelize | Node.js Database Query Builders and ORMs Comparison \- NPM Compare, acessado em agosto 26, 2025, [https://npm-compare.com/knex,prisma,sequelize,typeorm](https://npm-compare.com/knex,prisma,sequelize,typeorm)  
28. Design de Banco de Dados Multi-inquilino : r/Supabase \- Reddit, acessado em agosto 19, 2025, [https://www.reddit.com/r/Supabase/comments/1cb4blm/multitenant\_database\_design/?tl=pt-br](https://www.reddit.com/r/Supabase/comments/1cb4blm/multitenant_database_design/?tl=pt-br)  
29. Uma Aplicação Mobile para Sistematização de Fichas de Alunos de Academias \- Lume UFRGS, acessado em agosto 19, 2025, [https://lume.ufrgs.br/bitstream/handle/10183/212921/001117007.pdf?sequence=1](https://lume.ufrgs.br/bitstream/handle/10183/212921/001117007.pdf?sequence=1)  
30. Alpha Progression Gym Tracker – Apps no Google Play, acessado em agosto 19, 2025, [https://play.google.com/store/apps/details?id=com.alphaprogression.alphaprogression\&hl=pt](https://play.google.com/store/apps/details?id=com.alphaprogression.alphaprogression&hl=pt)  
31. Acompanhe seu progresso com os melhores apps que monitoram evolução muscular por foto\! \- Lance, acessado em agosto 19, 2025, [https://www.lance.com.br/outros-lances/2025/08/01/acompanhe-seu-progresso-com-os-melhores-apps-que-monitoram-evolucao-muscular-por-foto/](https://www.lance.com.br/outros-lances/2025/08/01/acompanhe-seu-progresso-com-os-melhores-apps-que-monitoram-evolucao-muscular-por-foto/)  
32. App Para Personal Trainer | HexFit \- A excelência em aplicativos para personal trainers, acessado em agosto 19, 2025, [https://www.myhexfit.com/pt-br/](https://www.myhexfit.com/pt-br/)  
33. MFIT: O Melhor Aplicativo para Personal Trainer, acessado em agosto 19, 2025, [https://www.mfitpersonal.com.br/](https://www.mfitpersonal.com.br/)  
34. Só Treino: Sistema para gestão de academia e estúdios, acessado em agosto 19, 2025, [https://sotreino.com.br/](https://sotreino.com.br/)  
35. Using Capacitor with React, acessado em agosto 19, 2025, [https://capacitorjs.com/solution/react](https://capacitorjs.com/solution/react)  
36. Getting Started with ESLint \- ESLint \- Pluggable JavaScript Linter, acessado em agosto 26, 2025, [https://eslint.org/docs/latest/use/getting-started](https://eslint.org/docs/latest/use/getting-started)  
37. Configure ESLint \- ESLint \- Pluggable JavaScript Linter, acessado em agosto 26, 2025, [https://eslint.org/docs/latest/use/configure/](https://eslint.org/docs/latest/use/configure/)  
38. TSConfig Option: strict \- TypeScript, acessado em agosto 26, 2025, [https://www.typescriptlang.org/tsconfig/strict.html](https://www.typescriptlang.org/tsconfig/strict.html)  
39. Typescript plugin that allows turning on strict mode in specific files or directories. \- GitHub, acessado em agosto 26, 2025, [https://github.com/allegro/typescript-strict-plugin](https://github.com/allegro/typescript-strict-plugin)  
40. Joi vs Zod: Choosing the Right Validation Library | Better Stack Community, acessado em agosto 26, 2025, [https://betterstack.com/community/guides/scaling-nodejs/joi-vs-zod/](https://betterstack.com/community/guides/scaling-nodejs/joi-vs-zod/)  
41. Qual é a sua definição de um Teste Unitário, Teste de Integração e Teste de ponta a ponta? : r/programming \- Reddit, acessado em agosto 26, 2025, [https://www.reddit.com/r/programming/comments/1cbdmg5/what\_is\_your\_definition\_of\_a\_unit\_integration\_and/?tl=pt-br](https://www.reddit.com/r/programming/comments/1cbdmg5/what_is_your_definition_of_a_unit_integration_and/?tl=pt-br)  
42. Vitest: Uma evolução do Jest \- by Joalison Pereira \- Medium, acessado em agosto 26, 2025, [https://medium.com/@joalisonpereira/vitest-uma-evolu%C3%A7%C3%A3o-do-jest-49db62c50cc5](https://medium.com/@joalisonpereira/vitest-uma-evolu%C3%A7%C3%A3o-do-jest-49db62c50cc5)  
43. Testes em aplicações React com VITE \+ VITEST \- DEV Community, acessado em agosto 26, 2025, [https://dev.to/dnokaneda/testes-em-aplicacoes-react-com-vite-vitest-386l](https://dev.to/dnokaneda/testes-em-aplicacoes-react-com-vite-vitest-386l)  
44. audit-ci \- NPM, acessado em agosto 26, 2025, [https://www.npmjs.com/package/audit-ci](https://www.npmjs.com/package/audit-ci)  
45. Tudo sobre Testes \- Testes Unitários vs. Testes de Integração vs. Testes E2E | by Ricardo Pedroni | RPEDRONI | Medium, acessado em agosto 26, 2025, [https://medium.com/rpedroni/tudo-sobre-testes-testes-unit%C3%A1rios-vs-testes-de-integra%C3%A7%C3%A3o-vs-testes-e2e-6a7cc955779](https://medium.com/rpedroni/tudo-sobre-testes-testes-unit%C3%A1rios-vs-testes-de-integra%C3%A7%C3%A3o-vs-testes-e2e-6a7cc955779)  
46. Segurança de API: 8 práticas essenciais ao fazer integração \- Docusign, acessado em agosto 19, 2025, [https://www.docusign.com/pt-br/blog/seguranca-de-api](https://www.docusign.com/pt-br/blog/seguranca-de-api)  
47. A Developer's Tutorial to Using NPM Audit for Dependency Scanning \- Spectral, acessado em agosto 26, 2025, [https://spectralops.io/blog/a-developers-tutorial-to-using-npm-audit-for-dependency-scanning/](https://spectralops.io/blog/a-developers-tutorial-to-using-npm-audit-for-dependency-scanning/)  
48. CI/CD Integrations \- Trivy, acessado em agosto 26, 2025, [http://trivy.dev/v0.40/ecosystem/cicd/](http://trivy.dev/v0.40/ecosystem/cicd/)  
49. Integrate security into CI/CD with the Trivy scanner \- Aqua Security, acessado em agosto 26, 2025, [https://www.aquasec.com/news/integrate-security-into-ci-cd-with-the-trivy-scanner/](https://www.aquasec.com/news/integrate-security-into-ci-cd-with-the-trivy-scanner/)  
50. Best CI/CD Triggering Strategies for a Microservices "Monorepo"? : r/github \- Reddit, acessado em agosto 26, 2025, [https://www.reddit.com/r/github/comments/1im6f71/best\_cicd\_triggering\_strategies\_for\_a/](https://www.reddit.com/r/github/comments/1im6f71/best_cicd_triggering_strategies_for_a/)  
51. Personal Virtual: Vale A Pena? \- Senhor Tanquinho, acessado em agosto 19, 2025, [https://www.senhortanquinho.com/personal-virtual/](https://www.senhortanquinho.com/personal-virtual/)  
52. Prompt engineering for GitHub Copilot Chat, acessado em agosto 19, 2025, [https://docs.github.com/en/copilot/concepts/prompt-engineering](https://docs.github.com/en/copilot/concepts/prompt-engineering)