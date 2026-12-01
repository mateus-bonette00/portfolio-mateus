import type {
  Project,
  Skill,
  Experience,
  SkillGroupContent,
  PostgradEducation,
  LanguageItem,
} from "../types";
import { getCurrentLocale, type Locale } from "../i18n/routes";
import familyMoneyCoverImage from "../../imagem-da-capa-do-projeto-familyMoney.png";
import familyMoneyDemoVideo from "../../video-familyMoney-com-jazz.mp4";
import buscadorFornecedoresDemoVideo from "../../automacao-react-vite-nodejs-express-google-sheets.mp4";

const PROFILE_PT = {
  name: "Mateus Bonette",
  role: "AI Engineer e Software Engineer",
  tagline:
    "Desenvolvo software full stack e sistemas de IA em produção com LLMs, RAG, agentes e servidores MCP conectados a dados reais.",
  location: "São Paulo, Brasil",
  email: "mateus.bonette00@gmail.com",
  bio: "Cofundador da Junta Já, bacharel em Ciência da Computação pela UNIFEI e pós-graduando em Engenharia de IA Aplicada pela UNIPDS.",
  social: {
    github: "https://github.com/mateus-bonette00",
    linkedin: "https://www.linkedin.com/in/mateus-bonette/",
    instagram: "https://www.instagram.com/mateus_bonette/",
    discord: "https://discord.com/users/369971337755623427",
    whatsapp: "https://wa.me/5535998183459",
  },
};

function buildGallery(prefix: string, count: number): string[] {
  return Array.from(
    { length: count },
    (_, i) => `/prints-do-projeto/${prefix}-${i + 1}.png`,
  );
}

const SKILLS_PT: Skill[] = [
  { name: "React", level: 92, category: "frontend" },
  { name: "TypeScript", level: 90, category: "frontend" },
  { name: "Next.js", level: 85, category: "frontend" },
  { name: "Tailwind CSS", level: 95, category: "frontend" },
  { name: "Node.js", level: 88, category: "backend" },
  { name: "NestJS", level: 80, category: "backend" },
  { name: "Python", level: 82, category: "backend" },
  { name: "PostgreSQL", level: 85, category: "data" },
  { name: "MongoDB", level: 78, category: "data" },
  { name: "Docker", level: 80, category: "devops" },
  { name: "AWS", level: 70, category: "devops" },
  { name: "Git", level: 92, category: "tools" },
];

const PROJECTS_PT: Project[] = [
  {
    id: "zoebot-openclaw",
    title: "ZoeBot OpenClaw",
    description:
      "Assistente multiagente controlada por WhatsApp com Gateway multi-LLM, RAG em LangChain.js e automações Node.js rodando em home lab próprio.",
    tags: ["LLMs", "RAG", "AI Agents", "LangChain.js", "Gemini", "WhatsApp Bot", "Docker", "APIs"],
    year: "2026",
    deviceType: "desktop",
    image: "/images/projects/cover/project-openclaw-whatsapp-preview.png",
    gallery: ["/images/projects/cover/project-openclaw-whatsapp-preview.png"],
    descriptionFull: `ZoeBot OpenClaw é uma plataforma pessoal de automação multiagente controlada por WhatsApp. A Zoe interpreta linguagem natural em um Gateway multi-LLM e roteia os comandos para agentes Node.js responsáveis por tarefas, lembretes, ideias, pesquisa FBA e consulta de conhecimento com RAG.

A arquitetura roda em home lab próprio, com Evolution API v2.3.6, PostgreSQL, Redis, Docker onde faz sentido e processos gerenciados por systemd. O projeto também separa interpretação com IA da lógica determinística dos agentes, mantendo decisões críticas previsíveis, auditáveis e controladas por código.`,
    highlights: [
      "Gateway conversacional com failover entre 5 LLMs para interpretar comandos e rotear tarefas.",
      "Cinco agentes em Node.js, sendo 4 determinísticos e 1 agente de RAG com LangChain.js e Gemini.",
      "Arquitetura ponta a ponta com Evolution API, PostgreSQL, Redis, systemd, Docker e watchdog automático.",
      "Agente FBA com Puppeteer, Keepa, Amazon SP-API, regras auditáveis e sincronização com Google Sheets.",
    ],
    techFull: [
      "Node.js",
      "JavaScript",
      "WhatsApp",
      "Evolution API",
      "LangChain.js",
      "Google Gemini",
      "RAG",
      "Embeddings",
      "Docker",
      "PostgreSQL",
      "Redis",
      "systemd",
      "Puppeteer",
      "Amazon SP-API",
      "Keepa",
      "Google Sheets",
      "Express",
      "Winston",
      "Cron",
    ],
    recruiterText:
      "Neste projeto eu desenhei uma arquitetura real de IA aplicada, conectando WhatsApp, múltiplos LLMs, agentes Node.js, RAG e automações operacionais em ambiente próprio 24/7. O resultado foi um sistema pessoal funcional, resiliente e evolutivo, com decisões técnicas proporcionais, foco em previsibilidade e integração ponta a ponta.",
    repo: "https://github.com/mateus-bonette00/config-open-claw",
  },
  {
    id: "buscador-fornecedores-amazon",
    title:
      "Buscador de Fornecedores para Amazon FBA e FBM em React, Vite, Node.js, Express e Homelab SSH.",
    subtitle:
      "Aplicação web em React, Vite, Node.js e Express que automatiza a pesquisa de fornecedores nos EUA via Keepa, calcula lucro FBM e FBA no Google Sheets e roda em servidor homelab Ubuntu 24 via SSH.",
    description:
      "Robô com painel em React e Vite e backend Node.js e Express para sellers de Amazon FBA e FBM. Consulta fornecedores via Keepa, calcula preço de venda e grava lucro, ROI e margem no Google Sheets, rodando em homelab Ubuntu 24 por SSH.",
    tags: [
      "React",
      "Vite",
      "Node.js",
      "Express",
      "Google Sheets",
      "Keepa",
      "SSH",
      "Amazon FBA",
    ],
    year: "2026",
    deviceType: "desktop",
    image: "/images/projects/cover/project-buscador-fornecedores-amazon-preview.png",
    video: buscadorFornecedoresDemoVideo,
    videoPoster:
      "/images/projects/cover/project-buscador-fornecedores-amazon-preview.png",
    opening:
      "O Buscador de Fornecedores Amazon é uma aplicação web de automação (RPA) desenvolvida em React, Vite, Node.js e Express para sellers de Amazon FBA e Amazon FBM nos Estados Unidos. A ferramenta substitui a pesquisa manual de revenda: recebe anúncios pelo Keepa (CSV ou API), por lista de ASINs ou por links da Amazon, extrai o código exato da peça (part number) e o tamanho do pack, consulta preço e estoque em fornecedores e calcula o preço de venda ideal. Na saída, grava cada produto aprovado nas colunas A até T do Google Sheets com fórmulas automáticas de lucro, ROI e margem para FBM (meta de 24%, comissão de 15% e preparo de US$ 7) e FBA (taxa padrão de US$ 6 editável por linha). Todo o processamento pesado roda em um servidor homelab com Linux Ubuntu 24 via SSH, mantendo o notebook de trabalho livre.",
    aboutTitle: "O que é e qual problema o projeto resolve?",
    descriptionFull:
      "Quem trabalha com revenda na Amazon dos EUA como seller FBA ou FBM repete diariamente uma rotina manual longa e sujeita a erro: exportar ou consultar anúncios no Keepa, abrir cada página para encontrar o part number da peça, identificar se o anúncio vende unidade ou pack, buscar o código exato em sites de fornecedores, validar se há estoque disponível, calcular comissão, frete, preparo e taxa FBA e preencher tudo em uma planilha.\n\nO Buscador de Fornecedores Amazon automatiza esse fluxo de ponta a ponta com uma regra central: na dúvida, não grava. Se um título da Amazon contém mais de um código possível, se o fornecedor não confirma o part number exato ou se o estoque não atinge o mínimo exigido, o produto fica retido como pendente no painel com o motivo explícito. Isso evita que ofertas incompletas ou margens distorcidas cheguem à planilha de precificação.\n\nA arquitetura separa interface e processamento. O painel em React 18 e Vite roda no notebook de trabalho (Linux Ubuntu 24), enquanto o backend em Node.js 20 e Express executa os lotes no meu servidor homelab (também Linux Ubuntu 24) por SSH, com suporte a execução contínua como serviço systemd atrás de túnel SSH.",
    howItWorksTitle: "Como funciona o fluxo de ponta a ponta?",
    howItWorks: [
      "Entrada dos anúncios: o usuário informa a marca, o limite do lote e escolhe a origem entre Simulação, Consulta na API do Keepa, importação de CSV do Keepa ou lista de ASINs e links da Amazon.",
      "Cadastro e teste de fornecedores: no painel, é possível cadastrar até 8 sites (10 links por site) com frete e prazo próprios. Antes de disparar um lote, o botão Testar valida um part number real, mostra preço e estoque lidos e converte URLs de busca no padrão {part}.",
      "Extração e consulta: o backend em Node.js extrai o part number e o pack do título, executa até 3 consultas em paralelo usando leitores dedicados (Motion e SMC via extensão Chrome Manifest V3) ou leitor genérico por link (HTML e JSON-LD) e verifica a VPN dos EUA pelo nmcli quando necessário.",
      "Escolha e cálculo: as ofertas válidas passam pelas regras de estoque mínimo e preferência entre fornecedores. O preço de venda é calculado com aritmética exata em centavos (BigInt) para atingir cerca de 24% de margem FBM.",
      "Gravação e auditoria na planilha: os produtos aprovados são gravados nas colunas A até T do Google Sheets via API REST v4. Em seguida, o backend relê cada linha gravada e só marca o produto como confirmado se o preço e as margens FBM e FBA baterem.",
    ],
    rulesTitle:
      "Quais regras de precificação FBM e FBA o sistema aplica?",
    rules: [
      {
        criterion: "Código da peça (Part Number)",
        rule: "Correspondência exata; códigos parecidos ou variações são recusados",
      },
      {
        criterion: "Estoque mínimo",
        rule: "Maior valor entre 11 unidades e o tamanho do pack do anúncio",
      },
      {
        criterion: "Escolha entre lojas dedicadas",
        rule: "Prioridade para Motion, salvo quando a SMC tem estoque 2,4 vezes maior",
      },
      {
        criterion: "Prazo de envio",
        rule: "5 dias na Motion; 6 dias (mesmo dia) ou 7 dias (dia seguinte) na SMC",
      },
      {
        criterion: "Frete de compra",
        rule: "US$ 40 na Motion e US$ 70 na SMC (editável por fornecedor no painel)",
      },
      {
        criterion: "Cálculo Amazon FBM",
        rule: "Meta de margem de ~24%, comissão Amazon de 15% e preparo padrão de US$ 7",
      },
      {
        criterion: "Cálculo Amazon FBA",
        rule: "Mesma base do FBM descontando a taxa FBA padrão de US$ 6 (editável por linha)",
      },
      {
        criterion: "Validação pós-gravação",
        rule: "Releitura automática das colunas A até T confirmando preço e margens FBM e FBA",
      },
    ],
    highlightsTitle: "Diferenciais técnicos e decisões de engenharia",
    highlights: [
      "Execução remota em homelab Ubuntu 24 via SSH: lotes e testes de fornecedor são disparados por SSH com autenticação por chave e conferência de known_hosts, ou com o serviço completo rodando em systemd acessado por túnel SSH. Chrome, VPN e credenciais ficam isolados no servidor sem abrir portas na rede.",
      "Painel React 18 e Vite com foco operacional: barra de status das integrações (Keepa API, Google Sheets, VPN SMC EUA ou Servidor homelab), tema claro e escuro com persistência, filtros rápidos (Todos, Confirmados e Pendentes), coluna comparativa Lucro FBM / FBA, histórico em SQLite sincronizado na URL (?job=<id>) e botão de reconexão em caso de queda do servidor local.",
      "Google Sheets API v4 sem SDK externo: autenticação via conta de serviço assinando o JWT RS256 diretamente com o módulo nativo node:crypto, preservando células e anotações do usuário fora do intervalo controlado.",
      "Extensão Chrome Manifest V3 sob demanda: comunicação entre o backend Node.js e o navegador por Native Messaging e socket Unix (/run/user/<uid>) restrita aos domínios dedicados, com limite de concorrência e fechamento automático de abas.",
      "Leitor genérico seguro contra falsos positivos e SSRF: valida schema.org (JSON-LD), meta dados e rótulos explícitos de Part Number, exige preço único em dólar e quantidade isolada em estoque, bloqueia redirecionamento entre domínios e rejeita IPs privados ou internos após resolução DNS.",
      "Segurança local e cobertura de testes: servidor Express restrito a 127.0.0.1 com validação de Host e Origin, Content Security Policy estrita e 20 testes automatizados com node:test, build do Vite e checagem da extensão Chrome executados a cada push no GitHub Actions.",
    ],
    recruiterText:
      "Na operação de sellers Amazon FBA e FBM, o maior custo de uma planilha montada à mão não é apenas o tempo gasto abrindo dezenas de abas, mas o risco de aprovar um item sem estoque real ou com margem negativa por erro de cálculo entre FBM e FBA.\n\nO sistema resolve os dois gargalos ao mesmo tempo. Primeiro, concentra busca, validação de part number, comparação de fornecedores e gravação conferida em um único fluxo rastreável com histórico em SQLite. Segundo, adota validação conservadora: itens ambíguos ficam pendentes com o motivo visível no painel em vez de contaminar a planilha. Por fim, deslocar o navegador, a VPN e a coleta para um servidor homelab Linux Ubuntu 24 via SSH permite executar lotes em segundo plano sem travar o notebook de trabalho. Os testes automatizados e o vídeo de demonstração utilizam dados de exemplo.",
    faqTitle:
      "Perguntas frequentes sobre o Buscador de Fornecedores Amazon",
    faq: [
      {
        question:
          "Este projeto usa inteligência artificial ou machine learning?",
        answer:
          "Não. Toda a lógica de extração de part number, identificação de pack, validação de estoque, escolha de fornecedor e cálculo de preço FBM e FBA é 100% determinística, garantindo previsibilidade e auditoria completa em cada linha gravada.",
      },
      {
        question: "Por que rodar os lotes em um homelab Ubuntu 24 via SSH?",
        answer:
          "Porque a consulta a determinados fornecedores exige sessão ativa do Google Chrome e VPN conectada nos EUA. Isolar esse ambiente no servidor homelab deixa o notebook de trabalho livre, evita expor portas na rede local e permite manter lotes rodando mesmo com o notebook desligado (no modo serviço systemd).",
      },
      {
        question:
          "Como o sistema evita gravar lucros ou ofertas erradas no Google Sheets?",
        answer:
          "Além de recusar páginas sem part number exato, preço único em dólar ou estoque numérico confirmado, o backend relê as colunas A até T logo após o batchUpdate na Google Sheets API v4 e só confirma o item quando o preço e as margens calculadas para FBM e FBA conferem.",
      },
      {
        question:
          "É possível testar o sistema sem chaves do Keepa ou credenciais do Google?",
        answer:
          "Sim. O painel possui o modo Simulação, que executa um lote com dados de exemplo localmente em http://127.0.0.1:8746 para demonstrar as regras de estoque, a regra 2,4x entre Motion e SMC, os filtros e a estimativa lado a lado de lucro FBM e FBA.",
      },
    ],
    techFull: [
      "React",
      "React 18",
      "Vite",
      "Vite 6",
      "Node.js",
      "Node.js 20",
      "Express",
      "Express 4",
      "JavaScript",
      "ES Modules (ESM)",
      "JSX",
      "HTML5",
      "CSS3",
      "SQLite",
      "Better-SQLite3",
      "REST API",
      "Google Sheets API v4",
      "Keepa API",
      "JWT (RS256)",
      "Node Crypto",
      "Chrome Extension",
      "Manifest V3",
      "Chrome Native Messaging",
      "Unix Domain Sockets",
      "HTMLParser2",
      "JSON-LD / Schema.org",
      "CSV Parser",
      "BigInt Arithmetic",
      "Web Scraping",
      "RPA",
      "Amazon FBA",
      "Amazon FBM",
      "Linux",
      "Ubuntu 24",
      "Homelab",
      "SSH",
      "SSH Tunneling",
      "Systemd",
      "Proton VPN",
      "NetworkManager (nmcli)",
      "Content Security Policy (CSP)",
      "SSRF Protection",
      "Node Test Runner (node:test)",
      "Playwright",
      "GitHub Actions",
      "CI/CD",
      "Git",
      "npm",
      "Responsive Design",
      "Accessibility (ARIA)",
    ],
    repo: "https://github.com/mateus-bonette00/buscador-fornecedores-amazon",
  },
  {
    id: "coinsight",
    title: "CoinSight TCC",
    description:
      "O desafio do CoinSight foi automatizar a análise do mercado financeiro, prevendo o preço de criptomoedas através do impacto das notícias globais. Desenvolvido em Python com banco PostgreSQL, o sistema substitui horas de coleta manual por pipelines ETL automatizados. Ele processa dados diários em modelos de Machine Learning, exibindo previsões em tempo real em um dashboard ágil criado com Streamlit para apoiar a tomada de decisão comercial.",
    tags: ["Python", "Streamlit", "Pandas", "Data Analysis", "Machine Learning", "PostgreSQL"],
    year: "2025",
    deviceType: "desktop",
    image: "/images/projects/cover/project-coinsight-preview.png",
    gallery: buildGallery("coinsight", 12),
    descriptionFull:
      "O projeto nasceu de uma pergunta essencial: é possível prever tendências no preço do Bitcoin usando não apenas gráficos financeiros, mas também o sentimento social do momento?\n\nPara responder a isso, foi construído um ecossistema que funciona de forma 100% autônoma. O sistema pesquisa os dados de mercado diariamente, cruza essas informações com notícias reais e redes sociais, salva os resultados em banco de dados e processa tudo através de modelos de Inteligência Artificial para identificar padrões. Todo esse fluxo culmina em uma interface web simples, onde o leitor entende de forma visual as previsões do modelo.\n\nA premissa principal do desenvolvimento foi submeter essa arquitetura a dados estritamente reais, provando a eficácia da ferramenta no mundo dos negócios, para muito além de um ambiente apenas acadêmico.",
    highlights: [
      "Arquitetura construída de forma independente: o módulo de busca de dados roda totalmente separado da tela final e do processamento da Inteligência Artificial.",
      "O sistema cruza os números puramente matemáticos do mercado com métricas de sentimento social e notícias em um único cálculo.",
      "Aplicação de validações temporais rigorosas para garantir que a previsão da IA se sustente no mundo real, sem sofrer distorções.",
      "As previsões de mercado são sempre salvas no banco de dados, permitindo realizar o comparativo futuro e cobrar a assertividade da ferramenta a longo prazo.",
      "A estruturação do backtesting foca em apurar riscos práticos de perda ou lucro e não somente em aprovações estatísticas limitadas.",
      "Integração tática do fluxo de movimentações mundiais e sociais visando injetar contexto analítico real nos indicadores de oscilação do ativo.",
    ],
    techFull: [
      "Python",
      "Streamlit",
      "SQLAlchemy",
      "PostgreSQL",
      "psycopg2-binary",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "XGBoost",
      "LightGBM",
      "TensorFlow/Keras",
      "Plotly",
      "yfinance",
      "Requests",
      "joblib",
      "python-dotenv",
      "vaderSentiment",
    ],
    recruiterText:
      "O mercado de cripto tem muita informação solta e analisar tudo de forma manual é quase impossível. O desafio aqui foi parar de tentar prever sem embasamento e usar dados reais para apoiar decisões. Foi montado um sistema completo do zero: desde a busca de preços e notícias até o armazenamento em banco de dados e aplicação de inteligência artificial. O resultado foi a transformação do caos em um painel direto que indica o que realmente está impactando o mercado, poupando horas de pesquisa manual.",
  },
  {
    id: "family-money",
    title: "FamilyMoney",
    description:
      "Aplicação full stack privada criada para organizar o controle financeiro real da família em um único sistema. O projeto reúne lançamentos manuais, sincronização bancária via Open Finance e importação de extratos PDF com revisão antes de salvar, trazendo clareza prática sobre gastos, saldo e economia mensal.",
    tags: ["Angular 19", "Node.js", "PostgreSQL", "Pluggy"],
    year: "2026",
    deviceType: "desktop",
    image: familyMoneyCoverImage,
    video: familyMoneyDemoVideo,
    videoPoster: familyMoneyCoverImage,
    descriptionFull:
      "O FamilyMoney nasceu de um problema doméstico real: faltava visibilidade para entender para onde o dinheiro da família estava indo ao longo do mês. Consultar aplicativo de banco, copiar dados manualmente e registrar tudo em planilhas diferentes gerava atraso, esquecimento e números inconsistentes.\n\nPara resolver isso, o sistema foi desenhado como uma aplicação privada de uso diário, centralizando três entradas de dados no mesmo fluxo: lançamento manual para registros rápidos, sincronização automática com bancos via Open Finance e importação de extratos PDF com revisão antes da persistência. A proposta era deixar o controle financeiro mais simples para pessoas leigas, sem depender de ferramentas genéricas, anúncios ou processos manuais cansativos.\n\nNa prática, o projeto entrega uma arquitetura completa com frontend Angular 19, backend Node.js + Express 5, PostgreSQL com precisão monetária e infraestrutura preparada para desenvolvimento local e deploy. O resultado é uma ferramenta que ajuda a enxergar gastos por categoria, acompanhar saldo e agir mais cedo quando o orçamento começa a sair do controle.",
    highlights: [
      "Fluxo híbrido de entrada de dados com lançamento manual, Open Finance via Pluggy e importação de extrato PDF no mesmo produto.",
      "Frontend em Angular 19 com standalone components, signals e lazy loading para manter a navegação leve e modular.",
      "Backend em Node.js + Express 5 com autenticação por PIN, hash com scrypt e proteção de segurança para dados financeiros.",
      "Persistência em PostgreSQL com NUMERIC(12,2), evitando erro de arredondamento em valores monetários.",
      "Leitura de extratos PDF no próprio servidor com pré-visualização antes de salvar, reduzindo erro de importação.",
      "Sincronização bancária com webhooks e estratégias de deduplicação para impedir transações repetidas.",
      "Estrutura de desenvolvimento e deploy organizada com Docker Compose e preparo para VPS Linux.",
    ],
    techFull: [
      "Angular 19",
      "TypeScript",
      "Standalone Components",
      "Angular Signals",
      "SCSS",
      "Node.js",
      "Express 5",
      "PostgreSQL 16",
      "Pluggy API",
      "Pluggy Connect SDK",
      "Open Finance",
      "pdf-parse",
      "Multer",
      "Helmet",
      "express-rate-limit",
      "scrypt",
      "HMAC-SHA256",
      "Docker Compose",
      "VPS Linux",
    ],
    recruiterText:
      "Esse projeto mostra um full stack construindo uma solução real para uso diário, e não apenas uma vitrine visual. O FamilyMoney reúne frontend moderno, backend seguro, precisão monetária, integração com API bancária, processamento de PDF e regras de consistência para dados financeiros. Ele demonstra capacidade de transformar um problema doméstico concreto em um produto funcional, útil e tecnicamente bem amarrado.",
    repo: "https://github.com/mateus-bonette00/family-money",
  },
  {
    id: "noara",
    title: "Noara E-commerce",
    description:
      "Para escalar vendas online sem perder a força consultiva do WhatsApp, o e-commerce digitalizou o negócio integrando cliente e gestão. A aplicação Full Stack uniu uma vitrine visual impecável em React/Vite com um robusto painel administrativo operando em Node.js (Fastify) e banco PostgreSQL via Prisma, resolvendo o caos logístico do estoque sem forçar um carrinho de compras limitante.",
    tags: ["React", "Fastify", "PostgreSQL", "Prisma"],
    year: "2025",
    deviceType: "desktop",
    image: "/images/projects/cover/noara-ecommerce-1.png",
    gallery: buildGallery("noara-ecommerce", 18),
    descriptionFull:
      "Este projeto atende à necessidade real de uma loja de semijoias cujo ponto forte de conversão sempre foi o atendimento direto com o cliente pelo WhatsApp. A grande meta tecnológica era digitalizar o negócio e escalar a marca sem quebrar essa conexão humana.\n\nA resposta para isso foi desenhar a arquitetura em dois mundos distintos. Para o público, foi construído um catálogo visualmente atraente, com filtros inteligentes e navegação rápida. Nos bastidores da loja, foi desenvolvido um painel de controle seguro para cadastro rápido de produtos, moderação de avaliações e visualização de balanços, tudo formatado para quem não entende de programação.\n\nA decisão estratégica de direcionar as vendas para o WhatsApp em vez de focar num tradicional carrinho de compras manteve a operação muito mais descomplicada e barata para a cliente, substituindo as planilhas manuais antigas por um fluxo limpo e pronto para o crescimento.",
    highlights: [
      "Operação dividida em sistemas especializados: uma vitrine focada na experiência de compra do cliente e um painel focado em gerir a operação da loja.",
      "Criação de um back-office verdadeiramente prático e seguro para uso diário da equipe administrativa.",
      "Gestão otimizada e relacional aplicada nos servidores controlando com responsabilidade o inventário, métricas da loja e análises.",
      "Banco de dados rigoroso, usando o tipo numérico adequado para garantir valores financeiros precisos, sem erro de arredondamento nos centavos.",
      "Otimização automática das fotos pesadas de joias no momento do upload, garantindo que o site carregue de forma instantânea para o consumidor.",
      "Nível de segurança empresarial no painel principal, utilizando estratégias modernas de blindagem para barrar totalmente acessos não-autorizados.",
      "Infraestrutura configurada sob forte robustez garantindo um sistema sólido online suportando com maestria toda fluência comercial contínua.",
    ],
    techFull: [
      "React 18",
      "React Router DOM 7",
      "Zustand",
      "Lucide React",
      "Node.js",
      "Fastify",
      "Prisma ORM",
      "bcryptjs",
      "Sharp",
      "PostgreSQL",
      "JWT",
      "Cookie HTTP-only",
      "Tailwind CSS",
      "Vite",
      "Nginx",
      "PM2",
    ],
    recruiterText:
      "Para viabilizar vendas online mantendo o contato próximo e o fechamento comercial via WhatsApp, o projeto evitou carrinhos de compra complexos. Em vez disso, desenvolveu-se uma vitrine digital integrada e um painel administrativo simplificado para controle de estoque. A solução eliminou o uso de planilhas manuais dispersas, profissionalizando a operação de vendas e preservando a proximidade no atendimento ao cliente.",
  },
  {
    id: "gabi-xavier",
    gallery: buildGallery("curso-gabi-xavier", 15),
    title: "Curso Pilates Gabi Xavier",
    description:
      "Para contornar o baixo retorno do tráfego orgânico, o foco comercial converteu visitantes através da qualificação do lead. Por meio de uma aplicação web de ponta com quiz interativo, a plataforma coleta metas, processa os dados e entrega ofertas altamente personalizadas. A solução integra Meta Pixel e Conversions API, guiando a inteligência dos anúncios direto do servidor e engatilhando vendas no checkout.",
    tags: ["Next.js", "React", "TypeScript", "Meta Pixel"],
    year: "2024",
    deviceType: "desktop",
    image: "/images/projects/cover/project-gabi-xavier-preview.png",
    descriptionFull:
      "Escalar a venda de infoprodutos exige estratégia, pois jogar tráfego diretamente em páginas genéricas costuma apresentar baixo retorno financeiro. A meta deste projeto foi desenhar uma inteligência de vendas antes de solicitar a compra do curso.\n\nPara resolver o gargalo, construiu-se um sistema onde o primeiro contato do visitante é um quiz analítico de perfil. Com base na idade, dificuldades e rotina do usuário, o sistema monta a página de vendas seguinte focado exatamente nos pontos de dor revelados.\n\nToda essa interação foi perfeitamente interligada ao rastreamento nativo do servidor da rede de publicidade, garantindo otimização máxima na inteligência dos anúncios da cliente.",
    highlights: [
      "O sistema unifica a qualificação de perfil, oferta dinâmica e fechamento final na mesma aplicação.",
      "A plataforma redesenha os textos principais em tempo real baseado nas dores escolhidas pelo usuário no momento inicial.",
      "O rastreamento de anúncios comunica diretamente com o servidor da rede social, garantindo que a base de inteligência aprenda com eficiência quem realmente compra.",
      "A arquitetura desenhada em blocos foi projetada unicamente visando expansão sem custos severos de programação.",
      "A organização do projeto permite adaptar layouts e links facilmente para abrigar o lançamento comercial de novos infoprodutos no futuro sem perdas de trabalho.",
    ],
    techFull: [
      "Next.js 16 (App Router)",
      "React 19",
      "TypeScript",
      "CSS Modules",
      "Route Handlers (API no Next.js)",
      "Meta Pixel",
      "Facebook Conversions API",
      "ESLint",
      "localStorage / sessionStorage",
      "Kiwify",
    ],
    recruiterText:
      "Direcionar tráfego para uma página estática não se mostrava eficiente para a conversão de vendas. Identificou-se a necessidade de qualificar o visitante antes da oferta comercial. Para solucionar isso, estruturou-se um quiz interativo de qualificação. Com base nas respostas (idade, dores e metas), a página adapta dinamicamente sua comunicação para o perfil do lead. A implementação otimizou o retorno sobre o investimento em anúncios (ROAS) e garantiu rastreamento preciso de eventos.",
  },
  {
    id: "teacher-ediane",
    gallery: buildGallery("curso-teacher-ediante", 20),
    title: "Curso Inglês na Mala",
    description:
      "Para libertar a professora de taxas operacionais altas em sites de terceiros, construiu-se uma área de membros integralmente exclusiva. Usando backend em Node.js/Express, a arquitetura administra autenticação via JWT e conecta-se via Webhook à API do Mercado Pago, lidando com pagamentos automáticos, envio de emails transacionais (Brevo) e bloqueio seguro do conteúdo multimídia.",
    tags: ["React", "Node.js", "PostgreSQL", "Mercado Pago"],
    year: "2024",
    deviceType: "desktop",
    image: "/images/projects/cover/project-teacher-ediane-preview.png",
    descriptionFull:
      "Vender cursos na internet dependendo de grandes plataformas costuma corroer a margem de lucro de profissionais da educação devido às altas comissões retidas. Para atacar essa perda, construiu-se uma plataforma de ensino inteiramente livre dessas amarras.\n\nO aluno entra por uma página comercial estruturada, solicita a compra e é direcionado para o fluxo do Mercado Pago. A genialidade da operação reside no pós-compra: os bastidores do sistema identificam que o pagamento entrou, liberam a conta do usuário com segurança e o aluno acessa o curso sozinho, tudo isso no piloto automático.\n\nAlém de possuir a liberdade de hospedar o conteúdo de forma privada, a área administrativa garante controle claro sobre pagamentos, progresso estudantil e fácil manutenção e expansão dos módulos de estudo sem complexidade técnica.",
    highlights: [
      "O processo se comunica direto com o gateway de pagamento protegendo contra qualquer cobrança acidental sobre a carteira do usuário final.",
      "Controle robusto de permissões e chaves seguras: só contas legalmente autenticadas navegam nas faixas contidas da área educacional.",
      "O perfil estudantil avança passando por verificações estritas, minimizando enormemente qualquer tipo de problema para a central de suporte aos alunos.",
      "A rotação e criação primária do passaporte do site exige apenas um clique simplificado garantindo acessibilidade e retenção perfeita.",
      "Painel administrativo completo foi planejado eliminando drasticamente as anotações financeiras que causavam fadiga em rotinas externas.",
      "O carregamento da carga de conteúdo viaja rapidamente mantendo a mídia do administrador intocada perante o consumo na plataforma dos alunos.",
      "Um arranjo super lógico defende com extrema responsabilidade as tentativas de reordenar módulos sem provocar qualquer falha nos índices da progressão dos que estão estudando simultaneamente.",
      "O projeto inteiro navega envolvido por uma armadura de validações profundas bloqueando quaisquer maliciosos tentando injetar peso nas requisições principais do servidor de banco de dados.",
    ],
    techFull: [
      "React",
      "React Router DOM",
      "Axios",
      "Node.js",
      "Express 5",
      "PostgreSQL",
      "pg",
      "bcrypt",
      "jsonwebtoken",
      "multer",
      "cors",
      "helmet",
      "express-rate-limit",
      "hpp",
      "Nodemailer",
      "Brevo API",
      "Vite",
      "ESLint",
      "PM2",
      "Nginx",
    ],
    recruiterText:
      "A demanda comercial visou a eliminação de comissões operacionais cobradas por plataformas de cursos terceirizadas. A solução foi a estruturação de uma área de membros proprietária. Com a integração do fluxo de pagamento automatizado via Mercado Pago, a liberação de acessos ocorre instantaneamente no pós-venda. A iniciativa otimizou as margens de lucro, descentralizou a gestão do sistema de cursos e automatizou o processo operacional de ponta a ponta.",
  },
  {
    id: "qota-finance",
    gallery: buildGallery("qota-finance", 14),
    title: "Qota Finance",
    description:
      "O problema do varejo internacional na Amazon era o descontrole de estoques em arquivos locais. A solução idealizada foi um painel gerencial corporativo que extrai inteligência de caixa comunicando com as rígidas SP-APIs da Amazon em tempo real. Orquestrado através de Background Workers e integrações pesadas, gera balanços e previne perda de fluxo emitindo alertas automatizados sem intervenção humana.",
    tags: ["Node.js", "TypeScript", "PostgreSQL", "Amazon SP-API", "Docker", "Dashboards", "Workers"],
    year: "2024",
    deviceType: "desktop",
    image: "/images/projects/cover/project-qota-finance-preview.png",
    descriptionFull:
      "O desafio de operar e-commerces em larga escala é que o volume esmaga a checagem manual, resultando em dados desconexos e planilhas atrasadas. A gestão de loja consumia tempo precioso para cruzar saídas comerciais com as entradas financeiras ativas da operação.\n\nA estruturação deste sistema focou em acessar os canais internos de segurança da gigante do varejo americano para extrair relatórios vitais automaticamente. Através de automações em background, construiu-se relógios de alerta para reposições de estoques em tempo real e um dashboard financeiro que deduz precisamente custos complexos operacionais da vitrine.\n\nEsse desenvolvimento encurtou absurdamente as antigas checagens na equipe administrativa. Os gestores encontram gráficos processados que revelam com clareza todo o comportamento cru do faturamento do negócio na palma da mão, tomando ações de compras focadas no risco mínimo de ausências na gôndola online.",
    highlights: [
      "Comunicação profunda com as plataformas nativas de vendas garantem importação de dados exatos sem requerer intervenções operacionais nos relatórios finais.",
      "Integração validada e testada rigorosamente para superar os muros rigorosos de privacidade da empresa vendedora suportando de forma limpa todas as regras digitais requeridas.",
      "O sistema extrai montantes monumentais de faturamento usando um alinhamento estruturado para evitar quaisquer picos mortais nos serviços hospedados diariamente.",
      "Tarefas autônomas funcionam operando checagens incansáveis em silêncio assegurando toda conferência bancária exigida durante os dias sem pausas e comunicando eventuais quebras de percurso.",
      "Todo código enxerga a verdadeira engenharia e matemática dos fornecedores internacionais, não omitindo variáveis de estocagem nem das passagens complexas que abatem do lucro real final do empresário na mesa corporativa.",
      "Robôs processam retornos automáticos lidando elegantemente com a comunicação externa no comércio baseando em formatos perfeitamente profissionais, amenizando os custos pesados no SAC comercial americano da parceira na ponta consumidora final global de modo imediato para elevar métricas orgânicas de retorno nas páginas das prateleiras gerais lá fora de forma assertiva de acordo com toda inteligência da equipe gestora no Brasil.",
      "Notificações essenciais evitam perdas brutais de fluxo sem abarrotar caixas operacionais dos gerentes, anotando que comunicou os alvos específicos de reabastecimento na medida inteligente com zero distorções desnecessárias na comunicação direta nos painéis virtuais ou aparelhos remotos deles de onde estiverem atuando ativamente nas revisões daquela operação.",
      "É uma aplicação dinâmica com fluência extrema e não algo dependente apenas do momento em que apertaram para baixar novos demonstrativos comerciais na área administrativa.",
    ],
    techFull: [
      "React 18",
      "Vite",
      "React Router DOM",
      "Axios",
      "Recharts",
      "CSS Modules",
      "Node.js",
      "Express",
      "TypeScript",
      "Knex",
      "Zod",
      "PostgreSQL",
      "Amazon SP-API",
      "AWS LWA",
      "AWS SigV4",
      "AWS SQS",
      "Nodemailer",
      "Docker Compose",
      "Nginx",
      "Caddy",
      "Vitest",
    ],
    recruiterText:
      "A operação de e-commerce da Qota na Amazon era gerida por planilhas dispersas e checagens manuais demoradas. Para organizar a operação, os dados foram integrados diretamente da Amazon, criando-se um sistema interno que alerta sobre a necessidade de reposição de estoque e exibe com precisão o fluxo de caixa. Isso automatizou o trabalho diário e trouxe clareza sobre o direcionamento financeiro da empresa.",
  },
  {
    id: "odontoclin",
    gallery: buildGallery("odontoclin", 4),
    title: "OdontoClin Agenda",
    description:
      "As perdas financeiras em clínicas causadas por ausências e dupla marcação exigiram automatização sistêmica. A solução consistiu em uma aplicação Full Stack blindada com um robusto controle de concorrência relacional em banco de dados e APIs JWT para os dentistas. A chave tecnológica uniu a confirmação digital integrando conexões diretas via bibliotecas do WhatsApp (Baileys), contendo atrasos operacionais.",
    tags: ["React", "Node.js", "PostgreSQL", "WhatsApp"],
    year: "2024",
    deviceType: "desktop",
    image: "/images/projects/cover/odontoclin-1.png",
    descriptionFull:
      "Clínicas em geral sofrem com uma dor operacional crônica: agendar pacientes manualmente gera dupla marcação e faltas que comprometem o faturamento. Foi preciso aplicar visão estratégica para sanar essa dinâmica construindo uma agenda inteligente conectada aos fluxos diretos dos dias modernos.\n\nA ferramenta gerenciou o atendimento nos bastidores. Embora a recepção reserve um horário em uma interface clara, a regra tecnológica principal proíbe estritamente que conflitos no horário existam em um mesmo consultório simultâneo.\n\nO grande sucesso, porém, reside na união com os serviços diretos como o sistema do WhatsApp. Na véspera, os recados solicitando confirmações são distribuídos integralmente pelas plataformas ativas do núcleo; uma decisão de negócios focada essencialmente na resolução ágil e na redução das cadeiras médicas inativas.",
    highlights: [
      "A defesa contra encadeamento dos horários cruzados foca num travamento vital profundo da tecnologia para impossibilitar desgastes humanos de secretárias cruzando consultas sem querer nos painéis de comando no momento da pressão intensa no atendimento presencial ou nas linhas remotas na porta principal da unidade empresarial atuante que utiliza os relatórios gerados todos os meses baseados na agenda final consolidada ali pra eles e processada nas avaliações diárias das tabelas operacionais da equipe médica especializada no Brasil.",
      "Interação sincronizada perfeitamente; o processo digital entrega visão externa ao cliente na mesma constância segura avaliada e acompanhada nos corredores médicos garantindo máxima sintonia relacional entre pontas e sistemas distintos de forma ágil.",
      "Implementação focada em enviar textos diretamente nos ambientes de rede mais fáceis pro contratante, sem perdas de tráfego, captando resoluções de forma integral no painel do banco e traduzindo de forma profissional e escalável num ecossistema nativo sem intervenções secundárias humanas frequentes do corpo gestor da administração predial e técnica na prática diária rotineira e intensa da equipe na matriz física central no Brasil e com estabilidade extrema no processo de longo prazo executado na ponta operante pra lá.",
      "O fluxo não assedia com comunicações irrelevantes e repetitivas graças aos filtros de moderação construídos rigorosamente no back-end para preservar uma imagem profissional imaculada.",
      "Autoridade fragmentada permite apresentar painéis de decisões adequados apenas pros respectivos escalões responsáveis pela área garantindo sigilo corporativo na ferramenta web da clínica sem brechas indesejáveis em dados delicados.",
      "Carregamentos pesados bloqueiam falhas através de barreiras inteligentes, blindando arquivos incompatíveis para preservar toda a velocidade natural das tabelas nos cadastros dos painéis operantes.",
      "A arquitetura visual foca diretamente no clique limpo; o time acessa o que importa, encurtando minutos cruciais de entendimento em treinamentos custosos do sistema para operações imediatas rápidas.",
    ],
    techFull: [
      "React 19",
      "React Router DOM",
      "Axios",
      "Dayjs",
      "Node.js",
      "Express",
      "PostgreSQL",
      "pg",
      "bcryptjs",
      "jsonwebtoken",
      "multer",
      "Baileys",
      "qrcode",
      "Vite",
      "ESLint",
      "Nodemon",
      "dotenv",
      "CSS puro",
      "PM2",
    ],
    recruiterText:
      "Agendamentos manuais geravam conflitos de horários e absenteísmo por esquecimento. Desenvolveu-se um sistema de agendamento que valida e bloqueia horários diretamente no banco de dados para impedir sobreposição de consultas, além de enviar notificações automáticas de confirmação via WhatsApp. A solução reduziu a taxa de faltas e otimizou o tempo de recepção, permitindo foco no atendimento presencial.",
  },
  {
    id: "techouse",
    gallery: ["/prints-do-projeto/APP-TECHOUSE.png"],
    title: "TecHouse Segurança App",
    description:
      "O suporte técnico recebia ligações desnecessárias porque o cliente perdia os softwares no smartphone. Desenvolveu-se um aplicativo Hub central utilizando o framework Flutter para Android. A infraestrutura gerou permissões avançadas (deeplinks e Intents explícitas) executando as próprias câmeras nativas da marca sem estresse, contornando travas do sistema operacional com zero fricção de tela.",
    tags: ["Flutter", "Dart", "Android Intents", "url_launcher"],
    year: "2023",
    deviceType: "mobile",
    image: "/images/projects/cover/project-techouse-preview.png",
    descriptionFull:
      "A usabilidade de múltiplos programas na rotina doméstica causa entraves em clientes com pouco domínio tecnológico. Consumidores de sistemas de segurança eletrônica frequentemente se perdiam para encontrar o serviço de alarmes no aparelho móvel, aumentando consideravelmente os custos de suporte da base.\n\nA resolução para esse ponto de estrangulamento foi arquitetar um aplicativo facilitador. Desenvolvido para funcionar livre das barreiras e de configurações extensas ou formulários imensos e maçantes, ele atua diretamente em cliques centrais que alavancam com precisão exata os sistemas já inseridos no aparelho ou disparam as mensagens padronizadas pra central do instalador com um único botão na primeira vista da tela.\n\nA estruturação resultou num ecossistema polido com integração inteligente. É um aplicativo livre de entraves pesados e altamente alinhado aos perfis leigos, otimizando bruscamente os níveis percebidos de zelo pós-venda e despressurizando linhas de atendimento gerais do negócio no longo prazo de modo absurdamente prático e inteligente pra corporação.",
    highlights: [
      "Os mecanismos se comunicam de maneira perfeita executando os elos primários de outras pontas do sistema operacional acionando comandos avançados em frações mínimas sem bugs no aparelho principal do usuário leigo de modo elegante e responsivo preservando toda usabilidade de impacto limpa e profissional focado ali pra facilitar a vida dele pra ele ver a câmera e nada mais.",
      "Configurações essenciais foram inseridas nas áreas cinzentas do núcleo estrutural visando estar plenamente lícito aos crivos rigorosos que os modernos provedores mobiles aplicam na arquitetura geral sem banimentos e com a estabilidade de conexão constante no projeto comercial aprovado validando toda credencial do código na nuvem e nos modelos portáteis rodando firmes hoje nos dispositivos modernos de mercado atual.",
      "Concebido estritamente para o ambiente profissional rápido; o clique aciona o propósito exato diminuindo tempo de uso irrelevante, resultando em satisfação absoluta no percurso perfeitamente curto criado e direcionado intencionalmente na prancheta das operações pro cara já pular de lá ativado nos painéis comerciais fundamentais de operação rotineira de vigilância e proteção sem poluição na face limpa oferecida pra consumo ativo do serviço corporativo real final contratado deles.",
      "Sua abordagem se foca 100% nas limitações técnicas do consumidor mais carente das inovações mantendo tudo amigável sem remover a estrutura técnica profissional complexa rodando escondida perfeitamente abaixo de um painel desenhado na beleza intuitiva da simplicidade prática e comercial exigida e atingida sem perda do alto valor gerado ao negócio no geral lá pro dono da loja ver os resultados da satisfação na diminuição maciça de confusão nas linhas de dúvidas.",
    ],
    techFull: [
      "Flutter",
      "Dart",
      "Material Design",
      "url_launcher",
      "android_intent_plus",
      "flutter_svg",
      "Flutter Lints",
      "Flutter Launcher Icons",
      "Gradle KTS",
      "Kotlin Android Plugin",
    ],
    recruiterText:
      "Muitos clientes de sistemas de segurança eletrônica encontravam dificuldades para localizar aplicativos nativos ou solicitar suporte. Na TecHouse, essa complexidade gerava um volume alto de chamados. A solução foi o desenvolvimento de um aplicativo leve que atua como hub de atalhos rápidos. Com apenas um clique, o usuário acessa imagens de câmeras ou inicia um chat de suporte no WhatsApp. A iniciativa otimizou o tempo de atendimento da equipe e elevou a percepção de profissionalismo do serviço.",
  },
  {
    id: "clinica-uh",
    gallery: buildGallery("Clinica-Medica-UH", 13),
    title: "UH Clínica Web",
    description:
      "Desenvolvimento de portal de clínica interativo, conectando de ponta a ponta o front-end e o back-end em uma simulação completa de agendamento de consultas.",
    tags: ["React", "Node.js", "Express", "Tailwind CSS"],
    year: "2023",
    deviceType: "desktop",
    image: "/images/projects/cover/project-clinica-uh-preview.png",
    descriptionFull:
      "A maioria dos portais voltados à saúde assemelha-se a panfletos estáticos, limitando a interatividade do usuário. Neste projeto, o desafio consistiu em estruturar uma plataforma web funcional para agendamentos clínicos, aproximando o paciente da prestação de serviços.\n\nToda a arquitetura foi desenvolvida do zero, contemplando a interface institucional e o portal do paciente com fluxos de cadastro e login simulados. A aplicação realiza a validação de todas as entradas, trafegando os dados sob protocolos seguros até a persistência no banco de dados.\n\nO escopo da solução demonstrou capacidade técnica de integração de ponta a ponta (full stack), conectando o front-end ao back-end de forma resiliente, o que resultou em excelente avaliação acadêmica e validação prática de engenharia de software.",
    highlights: [
      "Integração completa: desenvolvimento de interface de usuário, back-end de processamento e persistência de dados.",
      "Estruturação e validação de campos de entrada de dados para prevenção de falhas do usuário.",
      "O site já avisa na hora, com cor e detalhe, se a pessoa esqueceu de colocar uma arroba no email ou botou a senha errada.",
      "Montei o código igual peça de Lego: se precisar mudar um botão amanhã, arruma num lugar e resolve no site todo.",
      "Coloquei mapas reais e contato direto pro Zap para ser algo útil de verdade na vida de um cliente real.",
    ],
    techFull: [
      "React 18",
      "React Router DOM",
      "Axios",
      "React Hook Form",
      "Yup",
      "Tailwind CSS",
      "React Icons",
      "Node.js",
      "Express",
      "@react-google-maps/api",
      "Persistência em JSON local",
    ],
    recruiterText:
      "A maioria dos sites institucionais assemelha-se a um panfleto digital estático. O desafio aqui era criar uma página visualmente atraente e focada em conversão. Toda a base foi desenvolvida do zero para simular um agendamento clínico real, incluindo login, cadastro e validação. Esse projeto demonstra a capacidade de ir além do design visual, construindo toda a arquitetura de back-end necessária para o pleno funcionamento e geração de contatos para o negócio.",
  },
  {
    id: "conversor-mp4",
    gallery: ["/prints-do-projeto/Converter-Mp4-para-Mp3.png"],
    title: "Converter MP4 para MP3",
    description:
      "Automação local para extração offline de áudio em lote a partir de arquivos de vídeo, otimizando o fluxo de transcrição sem dependência de internet.",
    tags: ["Python", "CustomTkinter", "FFmpeg", "PyInstaller"],
    year: "2023",
    deviceType: "desktop",
    image: "/images/projects/cover/project-conversor-mp4-preview.png",
    descriptionFull:
      "Conversões online de vídeos corporativos pesados para extração de áudio costumam ser demoradas e expostas a anúncios ou riscos de segurança. Um cliente enfrentava esse problema diariamente para transcrever reuniões.\n\nPara resolver isso de forma definitiva, foi desenvolvida uma ferramenta local. O usuário abre o aplicativo, seleciona múltiplos vídeos simultaneamente, define o destino e executa a extração offline. O sistema processa e extrai o áudio diretamente no dispositivo.\n\nAlém de ser significativamente mais rápido por não depender de conexão de internet, o processo garante a privacidade das informações corporativas. O software foi empacotado para instalação simplificada em apenas dois cliques, operando como um aplicativo profissional.",
    highlights: [
      "Funciona até na caverna, sem usar um pingo de internet para converter.",
      "A tela é arrastar e clicar: feita para não precisar chamar a equipe de TI pra nada.",
      "Pode botar 50 vídeos de uma vez que ele avisa o que já acabou e o que ainda tá convertendo.",
      "Implementação de processamento assíncrono (multithreading) para evitar travamento da interface durante a conversão.",
      "O programa barra sozinho se o usuário mandar duas vezes o mesmo arquivo por engano.",
      "Não deixa apagar o áudio da semana passada se botar o mesmo nome de arquivo sem querer.",
      "Compatibilidade multiplataforma assegurando execução simplificada em diferentes sistemas operacionais.",
      "Pipeline de CI/CD para geração automatizada de instaladores a cada atualização de código.",
    ],
    techFull: [
      "Python",
      "CustomTkinter",
      "Tkinter",
      "FFmpeg",
      "Subprocess",
      "Threading",
      "Pathlib",
      "Bash",
      "Batch",
      "PyInstaller",
      "GitHub Actions",
      "Zenity",
      "Chocolatey",
    ],
    recruiterText:
      "O cliente perdia horas semanais realizando upload de vídeos pesados em plataformas web para extrair áudio e realizar transcrições. Foi desenvolvido um software local simplificado para resolver essa demanda de forma offline. O usuário arrasta os vídeos, clica em um botão e conclui a operação sem necessidade de internet. A solução acelerou o fluxo de trabalho e garantiu total privacidade e segurança dos dados locais.",
  },
  {
    id: "eco-afodelos",
    gallery: buildGallery("eco-de-afodelos", 9),
    title: "Ecos de Ásfodelos",
    description:
      "Garantir estabilidade de taxa de quadros e embates fluidos requer mais do que animação linear. Emulou-se o projeto focado integralmente na engine Godot orquestrando eventos baseados em tempo de forma inteligente. Ao ligar lógicas pesadas através de nós (Nodes), shaders táticos e comunicações via Sinais assíncronos, mitigou as panes e gerou um jogo completo para PCs limpo, suportando Gamepads e fluência técnica real.",
    tags: ["Godot 4.5", "GDScript", "GDShader", "HTML5"],
    year: "2023",
    deviceType: "desktop",
    image: "/images/projects/cover/project-eco-afodelos-preview.png",
    descriptionFull:
      "Lançar interação precisa em arenas digitais controladas obriga que as lógicas executadas não causem gargalos estruturais. Concentrando-se nesse aspecto, as fases orquestram escolhas e melhorias dinâmicas entre combates assegurando retenção contínua e imersão absoluta.\n\nA montagem alcançou seu ápice lógico estruturando os desafios de forma progressiva. O adversário final possui lógicas táticas que alternam comportamento baseadas em métricas da partida, forçando a matemática a agir simultaneamente em diversas frentes perante as respostas exigidas em tempo real.\n\nA resolução destas amarras críticas reflete perfeitamente a firmeza de uma engenharia em produto digital robusto. Luz, eventos simultâneos, decisões táticas de fundo e sonoridade viajam no sistema isentos da instabilidade inerente de protótipos complexos, comprovando sólida coordenação num ecossistema estressante e exigente de performance ponta a ponta sem fraturas pelo desgaste técnico em tela constante pro consumidor lá no painel ativado dele na ação central na ponta limpa de uso no aparelho ativo dele sem problemas e gargalos.",
    highlights: [
      "A inteligência das escolhas geradas produz métricas cruciais de auxílio à cada ação no cenário garantindo adaptações lógicas valiosas para o usuário prosseguir de maneira estável nas rotinas desenhadas em uso intenso.",
      "A matemática base encadeia recompensas interligadas que engajam sistematicamente e promovem retenção elevada ao longo das tomadas sucessivas de decisões estruturais.",
      "A estrutura central atua monitorando condições cruciais gerando reações complexas que se alinham sob a temperatura analítica das métricas e estados de combate ao redor do tempo sem dependência de engessamentos padrões limitados de respostas automáticas cruas das bases fracas.",
      "Criação sofisticada em blocos paralelos independentes informa frentes ativas isoladas se conectando por pacotes enxutos num ecossistema fluído impedindo totalmente quedas brutais nas taxas de quadros ou panes profundas visuais que afetem a entrega na base lógica da aplicação em rodagem na tela limpa pro usuário final ali na frente gerando estabilidade contínua pro mercado no longo prazo de exposição dele.",
      "A aplicação refina o controle absorvendo plenamente equipamentos periféricos garantindo paradas operacionais exatas isentas da mais leve quebra operacional no retorno imediato.",
      "Controles integrados entregam suporte gráfico altamente atrelado às ocorrências reais, munindo a percepção rápida por sinais de feedback precisos que orientam imediatamente a postura na rodada sem demandar leituras frias aos indicadores visuais secundários nas margens da apresentação ativa na tela principal focada limpa na ação pontual e dinâmica de forma limpa e impecável no contexto amplo de funcionamento constante lá na frente pra todos os níveis de percepções distintas do consumidor geral.",
    ],
    techFull: [
      "Godot 4.5",
      "GDScript",
      "Scenes .tscn",
      "CanvasLayer",
      "Control UI",
      "CharacterBody2D",
      "Area2D",
      "AnimatedSprite2D",
      "GDShader",
      "ShaderMaterial",
      "ConfigFile",
      "AudioServer",
      "DisplayServer",
      "Autoloads",
      "Windows Desktop Export",
      "Web Export",
      "Keyboard Input",
      "Gamepad Input",
    ],
    recruiterText:
      "O desenvolvimento de jogos como produtos completos requer planejamento estruturado e controle de performance. Neste projeto, o foco concentrou-se na arquitetura da espinha dorsal do software, integrando menus, lógica de combate, sistema de combos e inteligência artificial do adversário final. O resultado demonstra habilidade em gerenciar projetos de escopo longo, garantindo otimização de recursos e uma experiência de usuário fluida e livre de falhas.",
  },
  {
    id: "fba-automation",
    gallery: buildGallery("fba-automation", 7),
    title: "FBA Automation",
    description:
      "Validar lucros na Amazon abrindo abas massivas sobrecarregava as equipes com processos exaustivos e burocráticos. A automação construiu braços robóticos interativos via ecossistema FastAPI, Python e scriptagens de web scraping pelo Playwright. Com painéis de comandos visuais estruturados no React, a ferramenta minera catálogos, lê UPCs nativamente e gera exportações velozes direto pra Excel.",
    tags: ["Python", "FastAPI", "React", "Playwright", "PostgreSQL", "Docker", "LLMs", "Automation"],
    year: "2023",
    deviceType: "desktop",
    image: "/images/projects/cover/project-fba-automation-preview.png",
    descriptionFull:
      "Explorar métricas entre catálogos profundos pune a viabilidade comercial dos analistas operacionais. Validar margens rentáveis perante taxas agregadas da Amazon em uma escala manual era o grande freio limitante deste modelo diário corporativo nas remessas ao exterior.\n\nDiante da falha da produtividade humana frente aos vastos arranjos na tabela de insumos americanos, montou-se esta automação de vanguarda que interliga processos silenciosos nos navegadores num painel objetivo. A ferramenta substitui leituras visuais pela capacidade de processar simultaneamente bases inteiras buscando e devolvendo produtos matematicamente válidos focados na conversão limpa e assertiva do funil desenhado ao negócio diário.\n\nOs gargalos extenuantes se reduziram a poucos instantes em revisões analíticas puras na ponta. Evitaram-se lapsos humanos de interpretação na extração visual diária alavancando ganhos substanciais e escaláveis, entregando painéis enxutos, velozes e decisivos pra gestão em tempo real.",
    highlights: [
      "As raízes de sondagem estrutural na web foram implementadas suportando plasticidades não padronizadas visando nunca interromper varreduras nos blocos complexos dos parceiros sem perdas nos cruzamentos contínuos requeridos pela lógica pesada executada de fundo na base focada no garimpo incessante sem trava nem manutenção boba pra manter o ritmo operacional limpo.",
      "A ferramenta orquestra os elos invisíveis acoplando visuais amigáveis nos rastros reais dos processamentos escondidos assegurando confiança e acompanhamento constante sem gargalos na face gráfica ofertada ao empresário operante no dia a dia.",
      "O controle ativo blindou os registros gerados de maneira contínua, impedindo devastações em resultados apurados no caso imprevisível das malhas de conectividade oscilarem bruscamente nos turnos longos atuantes nos processos focados na leitura das malhas estrangeiras das vias remotas de conexão pra lá garantindo perenidade limpa dos acervos montados na memória ali da extração pontual pra empresa continuar sempre na linha focada no trabalho diário duro no servidor de rastreio incessante da firma sem medo de bugs sistêmicos locais ou problemas de infra externa imprevisível.",
      "Um espectro altíssimo de customizações assegura ajustes imediatos das engrenagens sem acionar manutenção sistêmica, proporcionando moldes precisos para táticas logísticas de variáveis flexíveis ativas diariamente na mesa das tomadas de decisão comercial na sede na ponta ativa operando tudo sozinhas sem fricção.",
      "Os fluxos geram comunicações instantâneas provendo segurança ao gestor do status tático e do panorama global dos processamentos engajados na rotina pesada de leitura constante com precisão máxima no painel principal monitorado por ele na mesa atenta e dedicada nos rumos do trabalho diário ativo.",
      "A inteligência de checagem afasta links não operantes, canalizando as energias do processamento exclusivamente para fontes lícitas e ativas, ampliando vigorosamente o escopo limpo das checagens sem tráfegos infrutíferos.",
      "Remessas enormes resultam em relatórios lapidados encaixados em planilhas impecáveis otimizando as verificações corporativas e isentando dobras e formatações manuais antes da consolidação do ciclo financeiro nas etapas táticas seguintes da empresa faturadora atuante ali.",
      "O cliente disponibiliza a lista no Google Planilhas e o sistema realiza a extração e integração dos dados de forma automatizada.",
      "Arquitetura robusta projetada para tolerar quedas e reconectar através de túneis VPN para contornar bloqueios regionais de requisições.",
    ],
    techFull: [
      "React",
      "React Router DOM",
      "JavaScript",
      "Vite",
      "Python",
      "FastAPI",
      "Uvicorn",
      "Playwright",
      "Pandas",
      "Requests",
      "BeautifulSoup",
      "lxml",
      "OpenPyXL",
      "Google Sheets CSV",
      "CSS",
      "ESLint",
    ],
    recruiterText:
      "A triagem de produtos para revenda na Amazon exigia análises manuais demoradas, item por item. Esse fluxo operacional foi automatizado com o desenvolvimento de um robô de varredura (web scraper). Com uma interface limpa e intuitiva, o processo que consumia horas passou a ser executado em minutos. A ferramenta analisa as listas de fornecedores automaticamente e filtra as oportunidades mais lucrativas, tornando o negócio escalável e otimizando o tempo dos analistas.",
  },
  {
    id: "panorama-covid",
    gallery: ["/prints-do-projeto/Panorama-covid-brasil.png"],
    title: "Panorama COVID Brasil",
    description:
      "Muitos analistas travam avaliando bases pandêmicas globais massivas preenchidas por lapsos de números ausentes. Direcionou-se essa dor tratando a informação brutal e aplicando lógicas puras via Pandas e linguagens em Python. Focando as descobertas limpas e modeladas nos relatórios gráficos do Matplotlib e Seaborn organizados rigorosamente sobre Jupyter Notebooks pra análises da presidência analítica.",
    tags: ["Python", "Pandas", "Matplotlib", "Seaborn"],
    year: "2022",
    deviceType: "desktop",
    image: "/images/projects/cover/project-panorama-covid-preview.png",
    descriptionFull:
      "Em análises de dados, a grande falha inicial encontra-se na desorganização das fontes massivas repletas de lacunas e incongruências lógicas. Este projeto lidou ativamente sobre essas bases, processando informações reais imensas com foco prático em tratar e alinhar cada ruído antes de projetar conclusões sobre cenários da saúde.\n\nA exploração caminhou de forma sólida em Python, desenhando matrizes de verificações temporais precisas. As tratativas focaram primordialmente na purificação de informações ausentes que mascaram os picos regionais; somente após essa higienização pesada gerou-se as visualizações ativas separando as óticas de análise do globo em detrimento às métricas exclusivas brasileiras.\n\nA intenção deste material ratifica a excelência aplicada para converter a matemática em comunicação de nível gerencial limpa e objetiva sem perder profundidade no rigor numérico da análise estrutural executada por trás para gerar visibilidade estratégica na frente.",
    highlights: [
      "Foi embasado estritamente em bases sólidas e desafiadoras da realidade tangível, fugindo de matrizes simplificadas de escopo acadêmico raso.",
      "Aplica técnicas profundas de profilaxia e verificação prévia buscando total garantia lógica na matéria-prima antes de alavancar conclusões teóricas das checagens processadas.",
      "Padronizações finas garantem alinhamentos temporais puros protegendo todo diagnóstico contra oscilações enganosas ou atípicas ao longo da jornada dos eventos processados ali nas tabelas cruzadas.",
      "A arquitetura visual prioriza narração efetiva de valor tático; os agrupamentos numéricos tornaram-se indicadores estritamente essenciais sem ruídos estéticos vazios pra tela analítica central.",
      "As inferências caminham paralelamente isolando realidades distantes perante os resultados que incidem diretamente na logística espacial de foco central pra evitar leituras genéricas não-acionáveis no escopo da gestão no alvo principal.",
      "As explanações traduzem perfeitamente os cálculos abstratos em direções amigáveis e plenamente utilizáveis até nas pontas não-científicas das hierarquias analíticas com total segurança interpretativa.",
    ],
    techFull: [
      "Python",
      "Jupyter Notebook",
      "Google Colab",
      "Pandas",
      "Matplotlib",
      "Seaborn",
      "matplotlib.ticker",
      "warnings",
      "Our World in Data",
      "CSV público via GitHub Raw",
    ],
    recruiterText:
      "Tabelas densas com milhões de registros costumam ser de difícil compreensão. Neste projeto, dados reais e complexos da pandemia foram tratados e estruturados. Em vez de fórmulas isoladas, as informações foram traduzidas in uma narrativa visual clara, com gráficos de fácil interpretação. O projeto demonstra a capacidade de coletar dados brutos e transformá-los em informações estratégicas para a tomada de decisão.",
  },
  {
    id: "dra-julia",
    gallery: buildGallery("site-links-dra-julia-bonette", 5),
    title: "Links Dra. Júlia Bonette",
    description:
      "A perda de pacientes nos complexos e genéricos sistemas de catálogos minou o perfil elitizado da Dra Júlia. Para contornar, gerou-se uma exclusividade limpa escrevendo diretamente em raiz (HTML e CSS). A página pura não sofre de gargalos externos oriundos de frameworks arrastados, contendo preceitos de mobilidade digital pra suportar os pulsos do Instagram entregando retenção instantânea.",
    tags: ["HTML5", "CSS3", "JavaScript", "WhatsApp"],
    year: "2022",
    deviceType: "desktop",
    image: "/images/projects/cover/project-dra-julia-preview.png",
    descriptionFull:
      "Direcionar perfis quentes oriundos das redes para ferramentas engessadas prejudica profundamente a identidade institucional de profissionais de ponta. A meta aplicada nesta interface isolada buscou garantir uma condução suave até a conversão sem pulverizar o tráfego nas rotas de concorrentes indiretos dentro desses agregadores massivos.\n\nA estratégia de formatação focou integralmente na performance purista do carregamento, entregando requisições imediatas assim que demandadas. Com linhas de códigos enxutas, as paletas e botões alocados retém visualmente o contratante sem oscilar por limitações habituais na hospedagem principal da web comum.\n\nA estrutura de ação culmina em caminhos totalmente pré-formatados; acessos focados em propostas recebem atalhos para interagir num ecossistema de negócio com mensagens perfeitamente estabelecidas pra garantir a facilidade exata exigida num setor tão concorrido no momento prático e sensível na tomada final de marcação nos quadros de visitas ativas ali no dia comercial estipulado.",
    highlights: [
      "Operações isentas de frameworks complexos proveem leveza incomparável no repasse ao usuário diminuindo bruscamente perdas de retenções causadas por atrasos na recepção das interfaces finais.",
      "As implementações alinham recados pré-formatados que direcionam perfeitamente as abordagens iniciais mitigando gargalos no primeiro alinhamento técnico entre cliente novo e recepção central.",
      "Campos altamente imersivos providenciam cliques ágeis focados na tolerância e inclusão tátil nas usabilidades em telas móveis contendo blocos interativos em toda sua área visível pra agir.",
      "As estruturas acatam integralmente comandos sequenciais de teclado reforçando bases fundamentais inclusivas na internet e suportando qualquer modo interativo sem travas para usos menos ortodoxos no ambiente final web seguro lá.",
      "Camadas de polimento providenciam retornos visuais engajadores nas marcações estéticas sem afetar severamente índices mecânicos operacionais nas ferramentas gerais de rodagem dos pixels nas visualizações focadas no capricho pra marca sem dor pra tecnologia.",
      "A maleabilidade das marcações transita perfeitamente nas resoluções sem corromper alinhamentos institucionais mantendo fidelidade estrita no computador central corporativo e na margem popular de uso rápido lá fora.",
      "Aplica lógicas sensíveis aos parâmetros internos dos sistemas lendo tolerâncias ao estresse das dinâmicas animadas e focando acessibilidade técnica contínua pro contratante não ter enjoo ou quebra em equipamentos mais limitados na sua origem de hardware lá na praça geral do acesso livre dele na ponta fina final.",
      "Consistência estética total permeia as faixas da aplicação evidenciando um rigor nas hierarquias visuais da identidade sem quebrar o laço corporativo nas separações lógicas entre a base do bloco institucional apresentado nas diretrizes firmadas sem atritos.",
    ],
    techFull: [
      "HTML5",
      "CSS3",
      "JavaScript Vanilla",
      "CSS Variables",
      "Media Queries",
      "Google Fonts",
      "WhatsApp wa.me",
      "Instagram",
      "SVG inline",
      "Assets locais de imagem",
    ],
    recruiterText:
      "Usar aquele Linktree genérico no Instagram estava barateando a imagem da clínica da cliente. Construí uma página exclusiva, rápida como um raio e pensada puramente em não perder a pessoa que clica. Não tem dependência de serviço externo, carrega na hora e manda a pessoa direto para o agendamento no WhatsApp. É a prova de que uma página leve e bem feita converte muito mais que uma ferramenta pronta e engessada.",
  },
  {
    id: "contatos-gabi",
    gallery: buildGallery("site-contatos-gabi", 4),
    title: "Links Gabriela Xavier",
    description:
      "Engessar marca pessoal corporativa sob agregadores rasos reduz o funil agressivo e não remonta a autoridade final na visão do assinante do material educativo. Utilizou-se inteligência fluida (HTML e CSS vanilla baseada em flexibilidade CSS moderna e Javascript) para montar um portfólio digital veloz emulando texturas premium sem perdas latentes, impulsionando tráfego qualificado rumo à compra final.",
    tags: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
    year: "2022",
    deviceType: "desktop",
    image: "/images/projects/cover/project-contatos-gabi-preview.png",
    descriptionFull:
      "No cenário digital concorrido das redes fechadas, apresentar contatos através de painéis agrupadores de praça barateiam a experiência de negócios focados na alta captação de clientes rentáveis. A estruturação precisava trazer solidez institucional atrelada à velocidade máxima sem travamentos nas margens do clique.\n\nA composição da plataforma foi concebida sob pilares minimalistas no nível do código porém altamente robusta em acabamentos visuais da frente. Ao remover a dependência de scripts maçantes, cada acesso projeta de imediato uma estrutura de botões inteligentes que dialogam responsivamente em todos os moldes visuais da base final conectada.\n\nO engajamento comercial é fortificado porque a página reage elegantemente e centraliza toda a confiança para o direcionamento de compra no fim do funil tático montado, preservando as medições fundamentais e sem entregar tráfego cruzado pra outros provedores perdidos nas malhas abertas de concorrentes em serviços genéricos gratuitos na operação atuante ali focada firmemente nela no final do mês ativo e limpo pra venda.",
    highlights: [
      "Uma entrega focada exime pesadas linguagens corporativas garantindo extrema aceleração de tráfego, mas emulando perfeitamente visuais sofisticados dignos de arranjos estéticos requintados nos pilares profissionais de grandes frentes na interface limpa e rápida.",
      "Configurou-se uma acessibilidade macro onde os limites de interações nos componentes estão maximizados extinguindo erros práticos na tomada ágil das intenções táticas primárias da navegação na urgência na interface contínua lá final.",
      "As estruturas acatam integralmente comandos sequenciais de teclado reforçando bases fundamentais inclusivas na internet e suportando qualquer modo interativo sem travas para usos menos ortodoxos no ambiente final web seguro lá.",
      "Interatividades pontuais utilizam matemática fundamental de animações nativas na estrutura abolindo dependências frágeis ou densas oriundas de bibliotecas importadas sujeitas a atrasos nos processamentos de estilo na renderização focada e lisa da matriz base final limpa ali no uso orgânico pra garantir retenção exata.",
      "Amplas respostas ao dinamismo dos hardwares reescalam as proporções dos componentes precisamente para a área viável assegurando um ambiente polido independente das oscilações visuais provenientes nas raízes da máquina que solicita o endereço comercial online da provedora da plataforma focada e ativa no domínio limpo pra consumo de conversão constante na massa popular acessando diariamente.",
      "A base contempla validações em preferências de redução cinemática nos sistemas da pessoa usuária para garantir estabilidade visual e confortável perante limitações estéticas de hardware.",
      "Estruturas lógicas elaboradas de maneira isolada proporcionam facilidade extrema na clonagem logística da rede provendo novas contas de serviços em janelas irrisórias de manutenções primárias de implantação ativa.",
    ],
    techFull: [
      "HTML5",
      "CSS3",
      "JavaScript Vanilla",
      "CSS custom properties",
      "Gradientes",
      "Glassmorphism",
      "Media queries",
      "Google Fonts",
      "WhatsApp wa.me",
      "Instagram",
      "Favicon",
      "Meta tags básicas de SEO",
    ],
    recruiterText:
      "A mesma lógica que apliquei para clínicas: a Gabi Xavier precisava de uma recepção digital mais profissional que um agregador de links comum. Fiz uma solução técnica sob medida que não trava, carrega os botões de vendas de forma impecável e reforça a marca pessoal dela de cara. É aquele tipo de detalhe técnico que custa pouco para carregar, mas que retém a pessoa no momento mais crítico: a hora do primeiro contato comercial.",
  },
  {
    id: "twitch-analytics",
    gallery: buildGallery("twitch-analytics", 6),
    title: "Twitch Analytics",
    description:
      "Buscando investidores perdidos em dados de lives em vídeos genéricos cruzados às pressas na interface visual padrão, elaborou-se o dashboard técnico com acesso focado no banco de dados da própria Twitch (API Rest). Aplicou-se Pandas e linguagens no Python conectando na frente analítica com a ferramenta Streamlit para injetar painéis visuais que limpam dados sujos providenciando tabelas de leads instantaneamente em formato CSV.",
    tags: ["Python", "Streamlit", "Twitch API", "Pandas"],
    year: "2024",
    deviceType: "desktop",
    image: "/prints-do-projeto/twitch-analytics-1.png",
    descriptionFull:
      "No ambiente comercial virtual, investidores falham nas tomadas de decisões tentando interpretar planilhas desconexas em plataformas onde os cruzamentos de sucesso limitam as visões macros focadas puramente na publicidade. Frente à ausência de cruzamentos práticos, desenhou-se um dashboard alinhando extrações diretas sobre os servidores raízes em tela polida e imediata.\n\nA estrutura se alimenta sem intermediários através do núcleo dos canais oficiais focando velocidade máxima em requisições seguras. O analista atua configurando blocos fáceis na tela onde em milissegundos o painel converte requisições colossais cruzando a performance das estrelas virtuais, horários em alta e picos de acessos na mesa da gerência da área competitiva.\n\nAbsteve-se do ruído caótico inerente dos métodos manuais. As informações são processadas perfeitamente alinhadas nos filtros propostos, e em frações minúsculas do percurso tradicional são transformadas num documento visual e também passíveis a se transferirem formatadas a repositórios bancários das planilhas para validações fiscais ou publicitárias nas gerências avançadas no ato na nuvem sem requerer engenharias avulsas de pontes nos bastidores ali operantes pra entrega firme de relatórios densos no dia comercial longo deles fechando ciclos analíticos de excelência em tempo recorde comprovado tecnicamente com muita força e fluidez do código-base em ação no mercado no painel seguro de acompanhamentos diários da métrica geral de desempenho de faturamento deles pra alinhar acordos financeiros limpos e velozes.",
    highlights: [
      "As conexões adentram portas oficias garantindo dados autorizados, auditáveis e imediatos em oposição à coleta ruidosa e irregular encontrada em serviços amadores gerando precisão plena comercial nas amostras extraídas.",
      "O layout baseia-se num buscador flexível; matrizes amplas processam o contexto cru devolvendo listas enxutas e qualificadas direcionando rapidamente os focos das pesquisas sem perambular em abas burocráticas inúteis pro gestor no controle veloz geral ali focado na conversão exata requerida de busca pontual sem trava no andamento rotineiro ativo.",
      "A ferramenta disponibiliza seleção avançada de colunas garantindo foco integral nos índices essenciais alinhados à exata necessidade do modelo analítico do gestor no instante da pesquisa.",
      "Operações compostas de agrupamentos lógicos proporcionam extração de nuances táticas nos cenários através de métricas cruzadas de alta relevância simultaneamente acionadas sem comprometer taxas de reposta.",
      "O sistema remata convertendo relatórios em arquivos essenciais gerenciais consolidando o fluxo numa formatação pronta e impecável pro acompanhamento contábil final do ecossistema principal de forma automática e imutável.",
      "Controles e atalhos rápidos dispõem panoramas previamente otimizados alinhando amostras fundamentais para análises preliminares eficientes sem exigir formulações minuciosas nas abordagens focadas puramente na agilidade no horizonte estratégico inicial do projeto.",
    ],
    techFull: [
      "Python",
      "Streamlit",
      "Twitch API",
      "Pandas",
      "Requests",
      "OpenPyXL",
      "Plotly",
      "python-dotenv",
    ],
    recruiterText:
      "Mapear criadores em destaque na Twitch exigia análises manuais lentas e cruzamento de planilhas. A solução foi integrar diretamente a API da plataforma para criar um painel dinâmico. O usuário pode pesquisar, filtrar e exportar relatórios em formato Excel ou CSV rapidamente. O projeto demonstra a habilidade de consumir APIs, conectar dados de forma inteligente e entregar painéis funcionais para análise de mercado.",
  },
];

const FEATURED_PROJECT_ORDER = [
  "zoebot-openclaw",
  "buscador-fornecedores-amazon",
  "fba-automation",
  "qota-finance",
  "coinsight",
] as const;

function withFeaturedProjectOrder(projects: Project[]): Project[] {
  const featuredRank = new Map<string, number>(
    FEATURED_PROJECT_ORDER.map((id, index) => [id, index]),
  );

  return projects
    .map((project, index) => ({ project, index }))
    .sort((a, b) => {
      const rankA = featuredRank.get(a.project.id);
      const rankB = featuredRank.get(b.project.id);

      if (rankA !== undefined && rankB !== undefined) return rankA - rankB;
      if (rankA !== undefined) return -1;
      if (rankB !== undefined) return 1;
      return a.index - b.index;
    })
    .map(({ project }) => project);
}

const ORDERED_PROJECTS_PT = withFeaturedProjectOrder(PROJECTS_PT);

const EXPERIENCES_PT: Experience[] = [
  {
    role: "Desenvolvedor Full Stack | IA Aplicada e Automação",
    company: "Moontech",
    employmentType: "Tempo integral",
    period: "mai de 2024 - até o momento",
    location: "Remoto",
    isCurrentRole: false,
    description: [
      "Fábrica de software focada em sistemas, plataformas, automações, IA aplicada e soluções digitais para empresas de diferentes segmentos.",
      "Experiência em fábrica de software com foco no desenvolvimento de sistemas web, plataformas digitais, integrações, automações inteligentes e soluções orientadas a negócio. Forte conexão entre frontend, backend, APIs, dados, infraestrutura, produto e relacionamento com clientes.",
      "A experiência teve foco em construção e evolução de aplicações com Angular, Next.js, GraphQL, PostgreSQL, Python, Docker e AWS, além de apoio a deploy, manutenção, correções, melhorias contínuas e entregas em ambiente produtivo.",
      "Também inclui atuação prática com IA aplicada e IA generativa em fluxos internos e comerciais, especialmente em automações conectadas ao HubSpot para qualificação de leads, geração de propostas, atendimento, suporte ao cliente, pós-venda e organização de informações comerciais.",
      "A vivência fortaleceu a capacidade de conectar desenvolvimento de software, automação, engenharia de IA, dados, produto e visão comercial para resolver problemas reais de operação, eficiência e relacionamento com clientes.",
    ],
    highlights: [
      "Desenvolvimento full stack de sistemas web com Angular, Next.js, GraphQL, PostgreSQL, APIs e integrações entre serviços.",
      "Construção de automações com IA aplicada e IA generativa integradas ao HubSpot para apoiar qualificação de leads, propostas, atendimento e pós-venda.",
      "Uso de LLMs e ferramentas modernas de IA para acelerar fluxos internos, organizar informações, apoiar tomada de decisão e reduzir tarefas manuais.",
      "Desenvolvimento de dashboards e visualizações com Python e Streamlit para acompanhamento de dados internos, indicadores e processos comerciais.",
      "Apoio em Docker, AWS, deploy, manutenção, monitoramento e automações em ambiente de produção.",
      "Integração entre tecnologia, produto, cliente e negócio para transformar demandas reais em soluções digitais aplicáveis.",
      "Colaboração em decisões técnicas e comerciais, com visão de produto, comunicação com clientes e foco em eficiência operacional.",
    ],
    techTags: [
      "Python",
      "Angular",
      "Next.js",
      "GraphQL",
      "PostgreSQL",
      "Docker",
      "AWS",
      "HubSpot",
      "Streamlit",
      "n8n",
      "IA Generativa",
      "IA Aplicada",
      "LLMs",
      "ChatGPT",
      "Claude",
      "Gemini",
      "Llama",
      "LangChain",
      "Hugging Face",
      "Ollama",
      "DeepSeek",
      "Mistral",
      "Perplexity",
      "Copilot",
      "Automação",
      "APIs",
    ],
    logoImage: "/images/experiences/moontech.jpeg",
    logoAlt: "Logo da Moontech",
  },
  {
    role: "Desenvolvedor Full Stack | Automação, IA Aplicada e Processos",
    company: "Pró-Saúde Materiais Odontomédicos",
    employmentType: "Tempo integral",
    period: "abr de 2020 - fev de 2022 · 1 ano 11 meses",
    location: "Itajubá, Minas Gerais, Brasil · No local",
    description: [
      "Digitalização, automação e melhoria de processos administrativos, comerciais e operacionais com foco em sistemas internos, dados, IA aplicada e eficiência.",
      "Experiência voltada à digitalização e automação de processos administrativos, comerciais e operacionais em empresa do setor odontomédico. O foco principal foi transformar rotinas manuais, controles dispersos e tarefas repetitivas em fluxos digitais mais simples, organizados e eficientes.",
      "A atuação envolveu automações com Python, JavaScript, Google Sheets, APIs e integrações entre ferramentas digitais para apoiar áreas como financeiro, estoque, atendimento, marketing, vendas, operação e gestão.",
      "A experiência também incluiu uso de IA aplicada e IA generativa em fluxos de comunicação, automação de redes sociais, organização de informações, atendimento e suporte a processos internos. O desenvolvimento de bot para WhatsApp integrado ao OpenClaw reforçou a aplicação prática de automação conversacional, integração de sistemas e melhoria de atendimento.",
      "Essa vivência consolidou uma base prática em engenharia de soluções com IA aplicada, automação de processos, integração de ferramentas, organização de dados operacionais e criação de sistemas internos para resolver problemas reais de negócio.",
    ],
    highlights: [
      "Automação de processos com Python, JavaScript, Google Sheets, APIs e integrações entre ferramentas digitais.",
      "Construção de sistemas internos para controle financeiro, estoque, organização operacional, atendimento e apoio à gestão.",
      "Uso de IA aplicada e IA generativa para apoiar comunicação, atendimento, redes sociais, rotinas comerciais e fluxos internos.",
      "Desenvolvimento de bot para WhatsApp integrado ao OpenClaw, conectando atendimento, automação e processos operacionais.",
      "Organização de dados financeiros, comerciais e operacionais para facilitar controle, acompanhamento e tomada de decisão.",
      "Redução de tarefas manuais por meio de automações, fluxos digitais e integração entre ferramentas.",
      "Transformação de necessidades reais de usuários não técnicos em soluções simples, acessíveis e úteis para a operação.",
    ],
    techTags: [
      "Python",
      "JavaScript",
      "Google Sheets",
      "APIs",
      "WhatsApp",
      "OpenClaw",
      "n8n",
      "Automação",
      "IA Aplicada",
      "IA Generativa",
      "ChatGPT",
      "Claude",
      "Gemini",
      "LangChain",
      "Ollama",
      "DeepSeek",
      "Copilot",
    ],
    logoImage: "/images/experiences/prosaude.jpg",
    logoAlt: "Logo da Pró-Saúde Materiais Odontomédicos",
  },
  {
    role: "Desenvolvedor Full Stack | Produto e Soluções Digitais",
    company: "(Empresa Júnior) byron.solutions",
    employmentType: "Tempo integral",
    period: "abr de 2020 - nov de 2021 · 1 ano 8 meses",
    location: "Itajubá, Minas Gerais, Brasil · Remoto",
    description: [
      "Software house júnior focada em desenvolvimento web, produto, gestão de projetos, UX/UI, integrações, APIs e soluções digitais para empresas.",
      "Experiência em software house júnior com foco no desenvolvimento de sites, aplicações web, sistemas internos, landing pages, fluxos CRUD, integrações via APIs REST e soluções digitais para clientes e projetos internos.",
      "A atuação combinou desenvolvimento full stack, produto, levantamento de requisitos, definição de escopo, prototipação, organização de entregas, comunicação com clientes e gestão de projetos. Essa base foi essencial para consolidar uma visão prática sobre como transformar necessidades de negócio em soluções técnicas bem estruturadas.",
      "A experiência também fortaleceu competências importantes para engenharia de IA e automação, como modelagem de problemas, análise de requisitos, desenho de fluxos, integração entre sistemas, organização de dados, experiência do usuário e comunicação entre áreas técnicas e não técnicas.",
      "O trabalho em projetos digitais, produto e relacionamento com clientes contribuiu diretamente para a capacidade de entender dores reais, estruturar soluções e conectar tecnologia, negócio e entrega de valor.",
    ],
    highlights: [
      "Desenvolvimento de sites, landing pages, sistemas web, funcionalidades CRUD e integrações via APIs REST.",
      "Construção de soluções digitais conectando frontend, backend, banco de dados, regras de negócio e experiência do usuário.",
      "Levantamento de requisitos, definição de escopo, organização de backlog e acompanhamento de tarefas no Trello.",
      "Versionamento com Git e GitHub em projetos internos e para clientes.",
      "Prototipação de interfaces no Figma e apoio na definição de UX/UI.",
      "Comunicação com clientes, desenvolvedores e stakeholders para transformar necessidades de negócio em entregas técnicas.",
      "Vivência com Product Ownership, gestão de projetos, venda consultiva de soluções digitais e comunicação de valor.",
      "Base prática em produto, requisitos, integrações e modelagem de problemas, competências essenciais para projetos de IA aplicada e automação.",
    ],
    techTags: [
      "Full Stack",
      "JavaScript",
      "TypeScript",
      "React",
      "Node.js",
      "APIs REST",
      "PostgreSQL",
      "Git",
      "GitHub",
      "Cloud",
      "Figma",
      "UX/UI",
      "Trello",
      "IA Aplicada",
      "IA Generativa",
      "ChatGPT",
    ],
    logoImage: "/images/experiences/byron.jpeg",
    logoAlt: "Logo da byron.solutions",
  },
  {
    role: "Professor Voluntário",
    company: "CAAI - Curso Assistencial Amigos de Itajubá",
    employmentType: "Voluntariado",
    period: "mar de 2019 - fev de 2021 · 2 anos",
    location: "Itajubá, Minas Gerais, Brasil",
    description: [
      "Experiência voluntária em educação, comunicação, didática e explicação de temas complexos de forma simples e acessível.",
      "Experiência voluntária em projeto educacional voltado à preparação de estudantes para vestibulares. A atuação como professor de Interpretação de Texto fortaleceu habilidades de comunicação, didática, liderança, organização de conteúdo, escuta ativa e adaptação de linguagem para diferentes públicos.",
      "Essa experiência contribuiu diretamente para a capacidade de explicar conceitos complexos com clareza, conduzir apresentações, organizar raciocínio, orientar pessoas e comunicar ideias de forma objetiva. Essas competências são aplicadas também em tecnologia, especialmente na comunicação com clientes, usuários, times técnicos, áreas de negócio e stakeholders.",
    ],
    highlights: [
      "Planejamento e condução de aulas para turmas preparatórias para vestibulares.",
      "Organização de conteúdo, didática e comunicação clara com estudantes.",
      "Explicação de temas complexos de forma simples, acessível e objetiva.",
      "Desenvolvimento de liderança, empatia, escuta ativa e adaptação de linguagem.",
      "Fortalecimento da capacidade de comunicar ideias técnicas e não técnicas para diferentes públicos.",
    ],
    techTags: [
      "Educação",
      "Comunicação",
      "Didática",
      "Liderança",
      "Empatia",
      "Clareza",
      "Voluntariado",
      "Organização",
      "Desenvolvimento Humano",
    ],
    logoImage: "/images/experiences/caai.jpeg",
    logoAlt: "Logo do CAAI",
  },
];

const EDUCATION_PT = {
  degree: "Bacharelado em Ciência da Computação",
  institution: "Universidade Federal de Itajubá (UNIFEI)",
  period: "2020 - dez. de 2025",
  description:
    "Base sólida em engenharia de software, algoritmos, estruturas de dados, bancos de dados, inteligência artificial, redes de computadores e arquitetura de sistemas. Durante a graduação, desenvolvi projetos acadêmicos e práticos com foco em desenvolvimento full stack, IA aplicada, automação, análise de dados, dashboards e sistemas inteligentes.",
  achievements: [
    "Professor voluntário no CAAI (2019–2021)",
    "Desenvolvedor Full Stack na byron.solutions (Empresa Júnior)",
    "Projetos práticos com IA Aplicada, RAG, LLMs e análise de dados",
  ],
  postgrad: {
    degree: "Pós-graduação Lato Sensu em Engenharia de IA Aplicada",
    institution: "UNIPDS (diploma emitido pela Anhanguera)",
    period: "nov. de 2026 - nov. de 2027",
    status: "Em andamento",
    description:
      "Especialização prática em IA Generativa, LLMs, RAG, agentes autônomos e arquitetura de sistemas com IA em produção, com projetos em JavaScript/TypeScript e Python.",
    highlights: [
      "LLMs e APIs de IA: OpenAI, Anthropic, Gemini, Ollama e Prompt Engineering",
      "RAG com PostgreSQL: embeddings, busca semântica, busca híbrida e Agentic RAG",
      "Agentes e Multi-Agent: Function Calling, ReAct, LangChain, LangGraph, CrewAI e ADK",
      "Servidores MCP integrados a APIs, bancos de dados e frontend",
      "Arquitetura, observabilidade e fine-tuning: model routing, cache semântico, guardrails, HITL e LoRA/PEFT",
      "IA para DevOps e Responsible AI: Kubernetes, Terraform, CI/CD e AIOps",
    ],
  } as PostgradEducation,
  languages: [
    { name: "Português", level: "Fluente ou nativo" },
    { name: "Inglês", level: "Avançado" },
  ] as LanguageItem[],
};

const NAV_LINKS_PT = [
  { label: "Início", href: "#hero" },
  { label: "Projetos", href: "/projetos" },
  { label: "Tecnologias", href: "#skills" },
  { label: "Experiências", href: "#experience" },
  { label: "Sobre", href: "#about" },
  { label: "Contato", href: "#contact" },
];

type NavLink = (typeof NAV_LINKS_PT)[number];
type EducationContent = typeof EDUCATION_PT;

export type PortfolioUiContent = {
  metadata: {
    title: string;
    description: string;
    ogTitle: string;
    imageAlt: string;
  };
  language: {
    label: string;
    switchToPortuguese: string;
    switchToEnglish: string;
  };
  theme: {
    enableLight: string;
    enableDark: string;
    lightTitle: string;
    darkTitle: string;
  };
  common: {
    readMore: string;
    readLess: string;
    caseLabel: string;
    featuredProject: string;
    context: string;
    process: string;
    result: string;
    viewDetails: string;
    projectTechAria: (title: string) => string;
    projectSummaryAria: (title: string) => string;
    accessProjectAria: (title: string) => string;
  };
  hero: {
    downloadResume: string;
    contact: string;
    availability: string;
    scrollDown: string;
    scrollDownAria: string;
  };
  about: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    titleEnd: string;
    graduationLabel: string;
    graduationCaption: string;
    graduationImageAlt: string;
    pillars: Array<{
      title: string;
      text: string;
    }>;
    paragraphs: string[];
  };
  value: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    titleEnd: string;
    intro: string;
    previousAria: string;
    nextAria: string;
    points: string[];
    cards: Array<{
      title: string;
      text: string;
      tag: string;
    }>;
    desktopSummary: string;
    mobileSummary: string;
    readSummary: string;
    hideSummary: string;
    mobileSummaryExpanded: string;
  };
  skills: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    titleEnd: string;
    description: string;
    filterLabel: string;
    featuredAreasLabel: string;
    otherAreasLabel: string;
    featuredBadge: string;
    allLabel: string;
    swipeLabel: string;
    areasLabel: string;
    skillsLabel: string;
    itemsLabel: string;
    masteryLabel: string;
    groups: SkillGroupContent[];
  };
  experience: {
    aria: string;
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    titleEnd: string;
    description: string;
    availabilityAria: string;
    timelineAria: string;
    current: string;
    start: string;
    latest: string;
    step: string;
    moontechLetterPt: string;
    moontechLetterEn: string;
    moontechLetterPtTitle: string;
    moontechLetterEnTitle: string;
  };
  projects: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    titleEnd: string;
    description: string;
    featuredCases: string;
    featuredCasesDescription: string;
    carouselAria: string;
    viewAll: string;
    allProjects: string;
    backToPortfolio: string;
    backToProjects: string;
    notFoundEyebrow: string;
    notFoundTitle: string;
    projectEyebrow: string;
    aboutProject: string;
    technicalHighlights: string;
    technologiesUsed: string;
    forRecruiters: string;
    openingLabel: string;
    ruleCriterion: string;
    ruleImplemented: string;
    viewProject: string;
    repository: string;
    underConstruction: string;
    reservedSpaceTitle: string;
    reservedSpaceText: string;
    openRepository: string;
    placeholderCover: string;
    placeholderInside: string;
    console: {
      windowTitle: string;
      listAria: string;
      runPrefix: string;
      hint: string;
      statusReady: string;
      statusModel: string;
      statusLoaded: (count: number) => string;
      openCase: string;
      outputAria: string;
      promptAria: string;
      promptPlaceholder: string;
      promptSend: string;
      promptEmpty: (query: string) => string;
      promptMatches: (count: number) => string;
      suggestionsLabel: string;
      suggestions: string[];
    };
  };
  gallery: {
    carouselRole: string;
    imagesAria: (title: string) => string;
    videoAria: (title: string) => string;
    imageAlt: (title: string, index: number, total: number) => string;
    previous: string;
    next: string;
    selectImage: string;
    goToImage: (index: number) => string;
    videoFallback: string;
  };
  education: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    titleEnd: string;
    description: string;
    mainImageAlt: string;
    ceremony: string;
    graduated: string;
    classImageAlt: string;
    classYear: string;
    degreeShort: string;
    numbers: string;
    yearsFormation: string;
    linesWritten: string;
    location: string;
    diplomaTitle: string;
    viewDiploma: string;
    postgradEyebrow: string;
    gradEyebrow: string;
    languagesLabel: string;
    languagesSubtitle: string;
    statusCompleted: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    copyEmailAria: string;
    emailCopiedAria: string;
    emailCopiedLabel: string;
    responseLabel: string;
    responseValue: string;
    locationLabel: string;
    locationValue: string;
  };
  footer: {
    backToTop: string;
    top: string;
    text: string;
  };
  linksPage: {
    backToPortfolio: string;
    whatsappCta: {
      label: string;
      message: string;
      aria: string;
    };
    links: Array<{
      label: string;
      description: string;
      kind: "portfolio" | "linkedin" | "resume" | "github";
    }>;
  };
  floatingWhatsApp: {
    aria: string;
  };
};

export type PortfolioContent = {
  profile: typeof PROFILE_PT;
  skills: Skill[];
  projects: Project[];
  experiences: Experience[];
  education: EducationContent;
  navLinks: NavLink[];
  ui: PortfolioUiContent;
};

const PROFILE_EN: typeof PROFILE_PT = {
  ...PROFILE_PT,
  role: "AI Engineer & Software Engineer",
  tagline:
    "I build full stack software and production AI systems with LLMs, RAG, AI agents, and MCP servers connected to real data.",
  location: "São Paulo, Brazil",
  bio: "Co-founder at Junta Já, Computer Science graduate from UNIFEI, and postgraduate student in Applied AI Engineering at UNIPDS.",
};

const PROJECT_TRANSLATIONS_EN: Record<string, Partial<Project>> = {
  "zoebot-openclaw": {
    description:
      "Multi-agent assistant controlled from WhatsApp, with a multi-LLM gateway, LangChain.js RAG, and Node.js automations running in a self-hosted home lab.",
    descriptionFull: `ZoeBot OpenClaw is a personal multi-agent automation platform controlled through WhatsApp. Zoe interprets natural language in a multi-LLM gateway and routes commands to Node.js agents responsible for tasks, reminders, ideas, FBA research, and knowledge retrieval with RAG.

The architecture runs in a self-hosted home lab with Evolution API v2.3.6, PostgreSQL, Redis, Docker where it makes sense, and processes managed by systemd. The project also separates AI-based interpretation from deterministic business logic, keeping critical decisions predictable, auditable, and code-driven.`,
    highlights: [
      "Conversational gateway with failover across 5 LLMs to interpret commands and route tasks.",
      "Five Node.js agents, with 4 deterministic flows and 1 RAG agent powered by LangChain.js and Gemini.",
      "End-to-end architecture with Evolution API, PostgreSQL, Redis, systemd, Docker, and an automatic watchdog.",
      "FBA agent using Puppeteer, Keepa, Amazon SP-API, auditable rules, and Google Sheets synchronization.",
    ],
    recruiterText:
      "In this project I designed a real applied AI architecture that connects WhatsApp, multiple LLMs, Node.js agents, RAG, and operational automations in a self-hosted 24/7 environment. The result was a resilient and evolving personal system, built with proportional technical decisions, predictable logic, and end-to-end integration.",
  },
  "buscador-fornecedores-amazon": {
    title:
      "Amazon FBA and FBM Supplier Finder in React, Vite, Node.js, Express, and Homelab SSH.",
    subtitle:
      "Web app in React, Vite, Node.js, and Express that automates US supplier research via Keepa, calculates FBM and FBA profit in Google Sheets, and runs on an Ubuntu 24 homelab server over SSH.",
    description:
      "Robot with a React and Vite dashboard and a Node.js and Express backend for Amazon FBA and FBM sellers. It looks up suppliers via Keepa, calculates selling price, and writes profit, ROI, and margin to Google Sheets, running on an Ubuntu 24 homelab over SSH.",
    opening:
      "The Amazon Supplier Finder is a web automation (RPA) application built with React, Vite, Node.js, and Express for Amazon FBA and Amazon FBM sellers in the United States. The tool replaces manual resale research: it receives listings from Keepa (CSV or API), from an ASIN list, or from Amazon links, extracts the exact part number and pack size, queries supplier price and stock, and calculates the ideal selling price. On output, it writes each approved product to Google Sheets columns A through T with automatic formulas for profit, ROI, and margin for FBM (24% target, 15% referral fee, and US$ 7 prep) and FBA (default US$ 6 fee, editable per row). All heavy processing runs on a homelab server with Linux Ubuntu 24 over SSH, keeping the work laptop free.",
    aboutTitle: "What is it, and which problem does the project solve?",
    descriptionFull:
      "Anyone reselling on Amazon US as an FBA or FBM seller repeats a long, error-prone manual routine every day: export or query listings in Keepa, open each page to find the part number, tell whether the listing sells a single unit or a pack, search the exact code on supplier sites, confirm stock, calculate referral fee, shipping, prep, and FBA fees, then fill it all into a spreadsheet.\n\nThe Amazon Supplier Finder automates that flow end to end with one central rule: when in doubt, do not write. If an Amazon title contains more than one possible code, if the supplier does not confirm the exact part number, or if stock is below the required minimum, the product stays pending in the dashboard with an explicit reason. That keeps incomplete offers and distorted margins out of the pricing sheet.\n\nThe architecture splits interface and processing. The React 18 and Vite dashboard runs on the work laptop (Linux Ubuntu 24), while the Node.js 20 and Express backend runs batches on my homelab server (also Linux Ubuntu 24) over SSH, with support for continuous execution as a systemd service behind an SSH tunnel.",
    howItWorksTitle: "How does the end-to-end flow work?",
    howItWorks: [
      "Listing intake: the user sets the brand, the batch limit, and the source among Simulation, Keepa API query, Keepa CSV import, or a list of ASINs and Amazon links.",
      "Supplier setup and test: the dashboard can register up to 8 sites (10 links per site) with their own shipping cost and lead time. Before a batch runs, Test validates a real part number, shows the price and stock that were read, and converts search URLs to the {part} pattern.",
      "Extraction and lookup: the Node.js backend extracts the part number and pack from the title, runs up to 3 queries in parallel using dedicated readers (Motion and SMC via a Chrome Manifest V3 extension) or a generic link reader (HTML and JSON-LD), and checks the US VPN with nmcli when needed.",
      "Selection and pricing: valid offers go through minimum-stock rules and supplier preference. Selling price is computed with exact cent arithmetic (BigInt) to reach about 24% FBM margin.",
      "Spreadsheet write and audit: approved products are written to Google Sheets columns A through T via REST API v4. The backend then rereads each written row and only marks the product as confirmed if the price and the FBM and FBA margins match.",
    ],
    rulesTitle: "Which FBM and FBA pricing rules does the system apply?",
    rules: [
      {
        criterion: "Part number",
        rule: "Exact match; similar codes or variations are rejected",
      },
      {
        criterion: "Minimum stock",
        rule: "The greater of 11 units and the listing pack size",
      },
      {
        criterion: "Dedicated store choice",
        rule: "Prefer Motion, unless SMC has 2.4 times more stock",
      },
      {
        criterion: "Shipping lead time",
        rule: "5 days at Motion; 6 days (same day) or 7 days (next day) at SMC",
      },
      {
        criterion: "Inbound shipping",
        rule: "US$ 40 at Motion and US$ 70 at SMC (editable per supplier in the dashboard)",
      },
      {
        criterion: "Amazon FBM pricing",
        rule: "~24% margin target, 15% Amazon referral fee, and US$ 7 default prep",
      },
      {
        criterion: "Amazon FBA pricing",
        rule: "Same FBM base minus the default US$ 6 FBA fee (editable per row)",
      },
      {
        criterion: "Post-write validation",
        rule: "Automatic reread of columns A through T confirming price and FBM and FBA margins",
      },
    ],
    highlightsTitle: "Technical differentiators and engineering decisions",
    highlights: [
      "Remote execution on an Ubuntu 24 homelab over SSH: batches and supplier tests are triggered over SSH with key authentication and known_hosts checks, or with the full service running under systemd reached through an SSH tunnel. Chrome, VPN, and credentials stay isolated on the server without opening ports on the network.",
      "Operational React 18 and Vite dashboard: integration status bar (Keepa API, Google Sheets, US SMC VPN or homelab server), light and dark theme with persistence, quick filters (All, Confirmed, and Pending), side-by-side FBM / FBA profit column, SQLite history synced in the URL (?job=<id>), and a reconnect button if the local server drops.",
      "Google Sheets API v4 without an external SDK: service-account auth signs the RS256 JWT directly with the native node:crypto module, leaving user cells and notes outside the controlled range untouched.",
      "On-demand Chrome Manifest V3 extension: Node.js backend talks to the browser through Native Messaging and a Unix socket (/run/user/<uid>) restricted to dedicated domains, with concurrency limits and automatic tab closing.",
      "Generic reader hardened against false positives and SSRF: validates schema.org (JSON-LD), meta data, and explicit Part Number labels, requires a single USD price and an isolated stock quantity, blocks cross-domain redirects, and rejects private or internal IPs after DNS resolution.",
      "Local security and test coverage: Express server bound to 127.0.0.1 with Host and Origin validation, a strict Content Security Policy, and 20 automated tests with node:test, the Vite build, and Chrome extension checks on every GitHub Actions push.",
    ],
    recruiterText:
      "For Amazon FBA and FBM sellers, the highest cost of a handmade spreadsheet is not only the time spent opening dozens of tabs. It is the risk of approving an item with no real stock or a negative margin from an FBM vs FBA calculation error.\n\nThe system closes both gaps at once. First, it concentrates search, part-number validation, supplier comparison, and a verified write into a single traceable flow with SQLite history. Second, it stays conservative: ambiguous items stay pending with a visible reason in the dashboard instead of contaminating the sheet. Finally, moving the browser, VPN, and collection onto a Linux Ubuntu 24 homelab over SSH lets batches run in the background without freezing the work laptop. Automated tests and the demo video use sample data.",
    faqTitle: "Frequently asked questions about the Amazon Supplier Finder",
    faq: [
      {
        question: "Does this project use artificial intelligence or machine learning?",
        answer:
          "No. All logic for part-number extraction, pack detection, stock validation, supplier choice, and FBM and FBA price calculation is 100% deterministic, which keeps every written row predictable and fully auditable.",
      },
      {
        question: "Why run batches on an Ubuntu 24 homelab over SSH?",
        answer:
          "Because some supplier lookups need an active Google Chrome session and a US VPN. Isolating that environment on the homelab keeps the work laptop free, avoids exposing ports on the local network, and lets batches keep running even if the laptop is off (systemd service mode).",
      },
      {
        question:
          "How does the system avoid writing wrong profits or offers to Google Sheets?",
        answer:
          "Besides rejecting pages without an exact part number, a single USD price, or a confirmed numeric stock, the backend rereads columns A through T right after the Google Sheets API v4 batchUpdate and only confirms the item when the computed FBM and FBA price and margins match.",
      },
      {
        question:
          "Can the system be tested without Keepa keys or Google credentials?",
        answer:
          "Yes. The dashboard has a Simulation mode that runs a sample batch locally at http://127.0.0.1:8746 to demonstrate stock rules, the 2.4x Motion vs SMC rule, filters, and side-by-side FBM and FBA profit estimates.",
      },
    ],
  },
  coinsight: {
    title: "CoinSight Thesis",
    description:
      "Python + Streamlit project that combines price ETL, PostgreSQL, Machine Learning models and analytical dashboards. The thesis investigated how social and geopolitical factors affect cryptocurrency prices.",
    descriptionFull:
      "CoinSight was built to answer a practical research question: how do social and geopolitical factors influence cryptocurrency prices, and how can those signals be incorporated into predictive models?\n\nTechnically, the project implements an end-to-end flow: OHLC data collection and updates for BTC, ETH, ADA and SOL through ETL; structured storage in PostgreSQL; a Streamlit web interface with multiple pages for visual exploration, indicators and forecasts; Machine Learning modules for feature engineering, training, model comparison, backtesting and walk-forward analysis; plus a geopolitical events, news and social sentiment layer to contextualize price movements.\n\nThe project was applied with real data in an analytical workflow, going beyond an academic prototype and showing concrete practical application.",
    highlights: [
      "Modular architecture separating ETL, interface, components and ML.",
      "Technical and geopolitical feature engineering in the same pipeline.",
      "Temporal validation and walk-forward analysis to reduce optimistic evaluation.",
      "Prediction persistence with database metrics for comparable history.",
      "Backtesting with risk and return metrics beyond statistical error.",
      "External context integration (events/news/social) in the analysis flow.",
    ],
    recruiterText:
      "Thesis project with real application that shows maturity across the data lifecycle: ingestion, modeling, evaluation and visualization. CoinSight demonstrates the ability to connect applied research with software engineering, especially in time-series scenarios and multi-source signal integration.",
  },
  "family-money": {
    description:
      "Private full stack web application created to manage real family finances in one place. The project combines manual entries, Open Finance bank sync and PDF statement import with review before saving, giving a practical view of expenses, balance and monthly savings.",
    descriptionFull:
      "FamilyMoney was born from a real household problem: there was no clear visibility into where the family money was going over the month. Checking banking apps, copying values manually and keeping data in scattered spreadsheets created delays, forgotten records and inconsistent totals.\n\nTo solve this, the system was designed as a private day-to-day application that centralizes three data entry flows in the same product: manual entries for quick records, automatic bank synchronization through Open Finance and PDF statement import with review before persistence. The goal was to make financial control simpler for non-technical users without relying on generic tools, ads or exhausting manual routines.\n\nIn practice, the project delivers a complete architecture with Angular 19 on the frontend, Node.js + Express 5 on the backend, PostgreSQL with exact monetary precision and infrastructure prepared for local development and deployment. The result is a tool that helps users understand category spending, track balance and react earlier when the budget starts drifting off course.",
    highlights: [
      "Hybrid data-input flow with manual entries, Pluggy-powered Open Finance sync and PDF statement import in the same product.",
      "Angular 19 frontend with standalone components, signals and lazy loading for a light and modular navigation flow.",
      "Node.js + Express 5 backend with PIN authentication, scrypt hashing and security measures for financial data.",
      "PostgreSQL persistence using NUMERIC(12,2), avoiding monetary rounding issues.",
      "PDF statement parsing on the server with preview before saving, reducing import mistakes.",
      "Bank synchronization with webhooks and deduplication strategies to prevent repeated transactions.",
      "Organized development and deployment setup with Docker Compose and Linux VPS readiness.",
    ],
    recruiterText:
      "This project shows a full stack engineer building a real tool for everyday usage instead of only a visual demo. FamilyMoney combines modern frontend, secure backend, exact monetary persistence, bank API integration, PDF processing and consistency rules for financial data. It demonstrates the ability to turn a concrete family problem into a useful, cohesive and production-minded product.",
  },
  noara: {
    description:
      "Real client project for NOARA Semi Joias, built and deployed after a prototype phase. It now runs with WhatsApp conversion and a custom backoffice for products, reviews, uploads and financial entries.",
    descriptionFull:
      "The NOARA Commerce Platform is a full stack application built for a real client in the semi-jewelry market. The project started as a visual prototype and, after approval, evolved into a production system.\n\nThe architecture is split into two parts: a React/Vite frontend with the public brand experience, catalog filters, product page, reviews and WhatsApp purchase journey; and a Fastify/Prisma/PostgreSQL backend for admin authentication, catalog management, reviews, uploads and financial control.\n\nThe business decision at this stage was to avoid an internal checkout and focus the funnel on WhatsApp, reducing initial complexity and cost. Even so, the system supports a real operation with an internal panel so the store owner can keep data updated without touching code.",
    highlights: [
      "Full stack architecture with clear separation between public frontend and backoffice.",
      "Functional admin panel for a real client operation.",
      "Relational modeling for catalog, reviews and finance with Prisma.",
      "Monetary values using Decimal in the database for financial precision.",
      "Image upload with resizing and automatic WebP conversion.",
      "Admin authentication with HTTP-only cookie and secure session validation.",
      "Automated deployment on Linux server with Nginx, PM2 and HTTPS.",
    ],
    recruiterText:
      "Full stack project for a real client, covering the full product delivery: public React experience, Fastify API with Prisma/PostgreSQL, admin authentication, catalog CRUD, media upload and an operational finance module. It demonstrates pragmatic technical decision-making, end-to-end execution and production deployment.",
  },
  "gabi-xavier": {
    title: "Gabi Xavier Pilates Course",
    description:
      "Real client project created to strengthen a professional brand and increase online course sales. It combines an interactive quiz, commercial landing page, social proof, offer plans and external checkout integration.",
    descriptionFull:
      "This commercial web project was built for a real client with the goal of strengthening brand positioning and generating more digital sales. The application works as a conversion funnel: users engage with a profile quiz, receive personalized direction and continue to an offer landing page with arguments, social proof and calls to action.\n\nIn the quiz, users provide data such as weight, height, age, goals, experience level, available routine and difficulties. The flow validates data step by step, saves the profile in the browser and uses that information to adapt parts of the landing page communication.\n\nThe project includes event tracking with Meta Pixel on the client and server-side delivery through the Conversions API, helping measure interest, clicks and purchase intent. The structure was built to be reusable for other digital products.",
    highlights: [
      "Complete funnel (quiz + personalization + offer + checkout) in one application.",
      "Typed profile-based content personalization.",
      "Hybrid tracking strategy: client-side and server-side through Conversions API.",
      "Code organized with reusable components.",
      "Structure easily adaptable to other infoproducts by changing content and URLs.",
    ],
    recruiterText:
      "Real client project that shows the ability to build web products focused on business outcomes. Complete Next.js funnel with qualification quiz, dynamic content personalization, conversion landing page and event tracking with Pixel + Conversions API. The case shows modern frontend skills, code organization and business-oriented product thinking.",
  },
  "teacher-ediane": {
    title: "Ingles na Mala Course",
    description:
      "Complete web application with landing page, Mercado Pago checkout, authentication, student area with audio and progress, and an admin panel for content and user operations.",
    descriptionFull:
      "The project implements a digital learning platform focused on commercial conversion and content delivery. A prospect enters through the landing page, understands the course, buys through Mercado Pago, confirms the email, sets a password and accesses the student area in one continuous flow.\n\nOn the technical side, the Node.js/Express backend handles JWT authentication, an idempotent purchase webhook, transactional emails through Brevo, audio upload, module progress tracking and content reordering with database transactions.\n\nThe admin panel allows independent management of students, purchases, modules and phrases without code access. The project is in production with its own domain and real daily use.",
    highlights: [
      "Payment flow with idempotent webhook, avoiding duplicate processing.",
      "Route protection by authentication, user role and active purchase.",
      "Registration with token and email verification code, including attempt limits.",
      "Password creation flow through token after purchase approval.",
      "Administrative dashboard for real operation of students, purchases and modules.",
      "Media upload and delivery through the backend itself.",
      "Phrase reordering with transaction to avoid numbering conflicts.",
      "Validations with CORS, Helmet, HPP and rate limiting.",
    ],
    recruiterText:
      "Full stack production project for a real education client, with its own domain, daily admin usage and a strong commercial context. It shows practical command of React, Node.js, PostgreSQL and external integrations, plus the ability to deliver a complete user journey from purchase to content access.",
  },
  "qota-finance": {
    description:
      "Application built for Qota Store real operations, integrating Amazon APIs, financial dashboards, alerts and automations. The system organizes recurring data and supports operational decisions with continuous updates.",
    descriptionFull:
      "Qota Finance is a full stack application built to support Qota Store real operations. The core idea was to move away from scattered screens, spreadsheets and manual checks, concentrating everything in one system with financial and operational reading in the same place.\n\nOn the backend, the project works with broad Amazon API integration used in the operation, plus email and logs for communication and traceability. The code includes periodic synchronization handling, duplicate execution protection, update timing control and business rules that keep data consistent.\n\nOn the frontend, the system delivers separate modules for dashboard, expenses, income, cash flow, purchased products, orders, alerts and automatic responses.",
    highlights: [
      "Broad integration with Amazon APIs used in a real operation.",
      "Custom SP-API client with LWA authentication and SigV4 signing.",
      "Rate limit control, retry and synchronization focused on stability.",
      "Background workers for sync, alerts and autoresponder.",
      "Specific financial business rules, such as Prep Center handling.",
      "Autoresponder with templates, variables and different channels.",
      "Alerts with deduplication, priority and delivery tracking.",
      "Data foundation based on recurring real data and continuous updates.",
    ],
    recruiterText:
      "Qota Finance shows the ability to build a real operations platform, not just an isolated interface. The project brings together Amazon integration, automations, financial rules and data organization in a clear, useful and technically consistent full stack application. It demonstrates product vision, backend strength and operational reliability awareness.",
  },
  odontoclin: {
    title: "OdontoClin Schedule",
    description:
      "Full stack application for a dental clinic routine, with weekly schedule, public appointment confirmation and WhatsApp automations. The project is in production, was used by a real clinic and replaced a manual, disorganized flow.",
    descriptionFull:
      "OdontoClin is a full stack application focused on a dental clinic routine. On the frontend, it delivers a visual weekly schedule, appointment creation and editing, appointment type definition, status control and week navigation. On the backend, it manages JWT authentication, database-level schedule conflict rules, profile photo upload and WhatsApp integration through Baileys.\n\nIn addition to the internal panel, the system includes a public route for patients to confirm or cancel appointments without login, plus automatic reminders with controls to avoid resending the same appointment.\n\nThe project is running in production, was deployed for a real clinic and replaced a process that previously depended on spreadsheets and manual communication. This makes it strong for a portfolio because it shows a real business solution with practical use, not just a demo interface.",
    highlights: [
      "Schedule conflict rule applied at the database level, not only on screen.",
      "Internal and public flows connected in the same system.",
      "WhatsApp integration tied to real clinic usage through Baileys.",
      "Automatic reminders with control to avoid sending the same appointment again.",
      "Role-based authorization with different access for dentist and secretary.",
      "Profile photo upload with file validation.",
      "Interface designed for daily operational use, focused on schedule and routine.",
    ],
    recruiterText:
      "OdontoClin shows the ability to deliver a full stack solution for a real operations problem. The project combines authentication, role permissions, scheduling, public appointment confirmation, WhatsApp automations and a database rule to prevent time conflicts. It is a clear example of work that goes beyond UI and enters product logic.",
  },
  techouse: {
    title: "TecHouse Security App",
    description:
      "Utility mobile app built for a real client in electronic security. In one screen, users access WhatsApp support, Instagram, the company location in Itajuba and open monitoring/alarm apps installed on Android.",
    descriptionFull:
      "The TecHouse Security App is an Android application built in Flutter for a real client in the electronic security sector. The goal is to simplify the routine of end customers who receive cameras, alarms and other security features, offering a single access point for support channels and operational apps.\n\nThe flow is simple and direct: splash screen, main screen and direct action buttons. Each button runs a specific action: open WhatsApp, open Instagram, show the Google Maps location or launch monitoring and alarm apps already installed on the customer phone.\n\nTechnically, integration with external apps uses deeplinks for web services and explicit intents for Android apps, with the correct QUERY_ALL_PACKAGES manifest configuration for Android 11+. The result is a lightweight app with no long loading screen and no unnecessary navigation.",
    highlights: [
      "Hybrid integration with external apps: deeplinks for services and explicit intents for installed apps.",
      "Android 11+ configuration with QUERY_ALL_PACKAGES and <queries> for app visibility.",
      "Productivity-oriented flow: open a resource in one tap, without long navigation.",
      "Simple interface for non-technical users, with correct technical implementation for mobile interoperability.",
    ],
    recruiterText:
      "Mobile project built for a real security client, focused on solving a concrete usability problem: centralizing support and essential tools in one app. It demonstrates the ability to understand business context, implement an objective solution and deliver practical value to end users.",
  },
  "clinica-uh": {
    title: "UH Clinic Web",
    description:
      "Academic full stack project for the XDES03 course, focused on turning a clinic institutional site into a functional experience. Beyond presentation, it implements a complete contact form, account creation and login flow with frontend/backend integration.",
    descriptionFull:
      "This project was developed as an academic assignment for the XDES03 course and represents a full stack web application for a fictional medical clinic called UH Clinic. The proposal combines institutional communication with real interaction features.\n\nThe React frontend delivers Home, About Us and Contact pages, SPA navigation, integrated map and WhatsApp button. On the functional side, the project implements contact form, account registration and login, all validated on the frontend and integrated with real Express backend APIs, with JSON files simulating data persistence.\n\nThe final result received a 9.5 grade in the course, showing execution quality and attention to project requirements.",
    highlights: [
      "Functional full stack delivery (interface + API + persistence).",
      "Complete form flow: contact, registration and login.",
      "Frontend input validation with error/success feedback.",
      "Modular structure with reusable pages and components.",
      "Google Maps and WhatsApp integration for a realistic local business context.",
    ],
    recruiterText:
      "Academic full stack project that shows a solid practical foundation in web development: React with routes and components, validated forms, Express backend integration and data persistence for real-use simulation. It demonstrates complete execution, visual care and understanding of user flows, with an academic result of 9.5.",
  },
  "conversor-mp4": {
    title: "MP4 to MP3 Converter",
    description:
      "Desktop tool with a graphical interface to select multiple MP4 videos, choose the output folder and generate MP3 files locally. It was designed to help a client convert recorded meetings into audio for AI transcription.",
    descriptionFull:
      "The project is a desktop application built in Python to convert MP4 files into MP3 locally. Instead of requiring terminal commands, it offers a visual interface with multiple file selection, destination folder choice, progress bar and clear success, warning and error feedback.\n\nIt was created for a client who recorded meetings on video and needed to convert several files at once to organize audio files and continue with AI transcription. The conversion happens entirely on the user computer, without depending on external services or platform accounts.\n\nThe project includes automated build with PyInstaller and GitHub Actions for Windows executable generation, and was also designed to run on Linux with configured dependencies.",
    highlights: [
      "Local conversion without depending on external services.",
      "Simple interface for non-technical users.",
      "Batch processing with visual feedback per file.",
      "Separate thread to keep the interface responsive during conversion.",
      "Handling for duplicate and invalid files.",
      "Protection against overwriting existing files.",
      "Delivery designed for Linux and Windows.",
      "Automated build with executable generation through GitHub Actions.",
    ],
    recruiterText:
      "This project shows maturity in delivering a simple but well-finished tool. It brings together a graphical interface, FFmpeg integration, batch processing, error handling and Windows packaging, making clear that practical solutions can be built beyond technical demos.",
  },
  "eco-afodelos": {
    title: "Echoes of Asphodels",
    description:
      "Academic 2D game project with arena rhythm, choices between waves and card-based progression. It was designed for in-person presentation and shows a complete match flow from initial menu to victory or defeat.",
    descriptionFull:
      "Echoes of Asphodels is a 2D game made in Godot that organizes the experience into a clear cycle: start screen, main menu, difficulty choice, match, wave progression, final boss and result screen. The project was developed as academic work and presented in person at a university indie games event at UNIFEI.\n\nCombat happens in an arena with waves of enemies. Between each wave, the Fortune Teller appears to offer progression cards that change the character behavior, creating real synergies between choices. The game ends with a boss phase with distinct attack patterns and its own transition.\n\nThe project demonstrates complete command of the Godot engine, using scenes, signals, shaders, autoloads, gamepad support and export to Web and Desktop.",
    highlights: [
      "Card system that changes character behavior in a visible and practical way.",
      "Synergies between card groups, creating a real decision layer in progression.",
      "Boss with its own structure, phase transition and different attack patterns.",
      "Interface and gameplay connected through signals, timers and separated scenes.",
      "Keyboard and controller support for combat, menus, pause and card selection.",
      "Visual and audio feedback for quick player reading during action.",
    ],
    recruiterText:
      "Echoes of Asphodels shows the ability to deliver a complete interactive project in Godot, with menu, combat, progression, interface, visual feedback and a closed experience. The game was developed as academic work and presented in person at a university event, reinforcing the ability to build something that works as both a playable product and a portfolio demo.",
  },
  "fba-automation": {
    description:
      "React, FastAPI and Playwright project built for a real client working with Amazon in the United States. The application centralizes tab capture, supplier scraping, UPC extraction, catalog filters and batch export to speed up a process that was mostly manual.",
    descriptionFull:
      "The FBA Automation Hub was built for a real client working with Amazon-related operations in the United States. The project came from a practical need: finding suppliers, locating products, validating whether those items fit the Amazon selling flow and organizing the data was slow, manual and dependent on many repeated checks.\n\nThe system was built to solve this problem end to end. On the frontend, there is a React interface with separate modules for seller processing, product processing, browser tab capture, supplier scraping and automation panel. On the backend, the application uses FastAPI to receive CSV files, apply filters, control automation and interact with the browser through debug mode.\n\nThe project includes supplier reading through Google Sheets, interrupted execution recovery, real-time logs, configurable operation profiles, XLSX export with template and VPN support for an international scenario.",
    highlights: [
      "UPC and title extraction with multiple strategies for pages with different structures.",
      "Integration between web interface and real browser automation through debug mode.",
      "Operational flow with persisted state and recovery from interrupted execution.",
      "Configurable automation profiles for different usage scenarios.",
      "Real-time log monitoring in the web panel.",
      "Link and domain quarantine for failures to avoid unproductive repetition.",
      "XLSX export with template and clickable HTML for quick review.",
      "Sequential supplier reading through Google Sheets integrated into the operational flow.",
      "Operational support for VPN usage in the international client context.",
    ],
    recruiterText:
      "This project shows the ability to build complete solutions for real operations problems. Instead of creating only an interface or an isolated script, it delivers a full stack tool connecting browser automation, data processing, API and web interface to reduce manual work, speed up decisions and organize a real client workflow.",
  },
  "panorama-covid": {
    title: "Brazil COVID Overview",
    description:
      "Data analysis project built in Jupyter Notebook to study COVID-19 evolution based on public Our World in Data data. It combines exploration, basic cleaning, regional comparison and visualizations focused on Brazil.",
    descriptionFull:
      "The Analytical COVID-19 Overview in Brazil is an exploratory data analysis project built in Python inside a Jupyter Notebook, with Pandas, Matplotlib and Seaborn. The dataset comes from Our World in Data, a public, real and widely recognized dataset for global health studies.\n\nThe notebook organizes the process in a didactic way: it loads data, handles dates, evaluates missing values, compares countries and regions and turns numbers into charts with textual explanations. The analysis is split into two views, global and Brazil, to better contextualize the patterns found.\n\nAs a personal study project, the focus is to show analytical reasoning and the ability to work with real public data. The result is a clear and useful portfolio piece for demonstrating exploratory analysis skills.",
    highlights: [
      "Works with a real and broad public dataset, not artificial data.",
      "Performs exploratory reading focused on data quality, structure and context.",
      "Handles the date column before deeper analysis.",
      "Uses charts to support interpretation, not only decoration.",
      "Separates global analysis and Brazil analysis to improve result reading.",
      "Presents explanations in accessible language inside the notebook.",
    ],
    recruiterText:
      "This project shows a practical data analysis delivery with Python on a real and publicly relevant topic. It demonstrates the ability to organize a large dataset, identify patterns, create useful visualizations and explain results clearly. For recruiters, it shows attention to data, analytical reasoning and technical communication.",
  },
  "dra-julia": {
    title: "Dr. Julia Bonette Links",
    description:
      "Real project for a healthcare client, created to gather important links into a modern, visual and easy-to-use page. The solution helps turn interest into direct contact with a more organized experience than a generic link aggregator.",
    descriptionFull:
      "This project is a static microsite created for the real client Dr. Julia Bonette, a dentist, focused on presentation, organization and conversion. The idea is to gather the main contact and information paths in a single page, making the journey easier for users who arrive at the brand and need to quickly understand how to contact the professional or access services.\n\nThe page was built with pure HTML, CSS and JavaScript, with no framework, focused on lightness, fast loading and consistent responsiveness. WhatsApp buttons use preformatted links to guide the first contact. The whole interaction was designed to work well on both mobile and desktop, with basic keyboard support and attention to reduced motion preferences.",
    highlights: [
      "Lightweight implementation without framework, suitable for a fast conversion page.",
      "Use of preformatted WhatsApp links to guide the first contact.",
      "Entire cards are clickable, improving usability.",
      "Keyboard support for basic accessibility.",
      "Visual microinteractions with mouse pointer and touch, without making the page heavy.",
      "Responsive layout with specific rules for desktop and mobile.",
      "Attention to reduced motion preference (prefers-reduced-motion).",
      "Consistent visual structure between top, cards, institutional section and footer.",
    ],
    recruiterText:
      "This project shows the ability to turn a simple need into a useful digital solution for a real client. The delivery combines content organization, visual identity, responsiveness, basic accessibility and conversion focus, reinforcing practical product vision and the ability to build interfaces that help users act quickly.",
  },
  "contatos-gabi": {
    title: "Gabriela Xavier Links",
    description:
      "Real project for a real client, focused on digital presence, professional presentation and conversion. The page gathers WhatsApp, Instagram, a course project and an institutional section in a responsive and personalized interface.",
    descriptionFull:
      "The links-contatos-gabi project is a static landing page developed for the real client Gabriela Xavier. The proposal is to work as a more beautiful, personalized and professional version of a common Linktree, gathering the client main contact paths, social networks and projects in one page.\n\nThe page was created to be shared in Instagram bio, WhatsApp, ads and other channels, making it easier to access quick actions such as scheduling, visiting the social profile and accessing the related course.\n\nThe implementation uses pure HTML, CSS and JavaScript, with glassmorphism effects, gradients, mouse pointer and touch interactions and support for prefers-reduced-motion, all without external framework dependencies.",
    highlights: [
      "Simple solution without framework, but with professional visual finish.",
      "Entire clickable cards, reducing navigation friction.",
      "Keyboard support for basic accessibility.",
      "Mouse pointer and touch interaction effect without depending on external libraries.",
      "Responsive behavior well solved for large screens and mobile.",
      "prefers-reduced-motion adjustment, showing accessibility care.",
      "Structure easy to reuse for other independent clients.",
    ],
    recruiterText:
      "Real client project that shows the ability to create web interfaces focused on presentation, conversion and usability. The delivery was built with pure HTML, CSS and JavaScript, with attention to responsiveness, basic accessibility and visual interaction, demonstrating frontend command and practical product vision.",
  },
  "twitch-analytics": {
    description:
      "Analytical dashboard that collects data from the public Twitch API and offers global search, advanced filters, table selection and export to Excel, CSV and JSON. It allows analysis of streamers, games, streams, videos and clips in one interface.",
    descriptionFull:
      "Twitch Analytics is a data analysis web application built on top of the public Twitch API. The proposal is to transform raw platform data into useful information for creators, analysts and curious users, allowing them to cross-reference streamers, games, languages and view metrics in the same screen.\n\nUsers choose which tables to use (streamers, games, streams, videos, clips), select columns, apply advanced filters across multiple fields and export results to Excel, CSV or JSON. It also includes global search, shortcuts for top streamers, popular games and segmentation by language and region (for example BR/PT).\n\nThe application uses Python with Streamlit for the interface, Pandas for data manipulation and direct integration with the Twitch API. The result is a practical tool that combines collection, transformation and visualization in a simple flow.",
    highlights: [
      "Direct integration with the public Twitch API for real-time data collection.",
      "Global search for streamers, games and languages in one input.",
      "Dynamic table and column selection to build the analysis view.",
      "Advanced filters across multiple fields with combinable operators.",
      "Result export to Excel, CSV, JSON and chart visualization.",
      "Shortcuts for top streamers, popular games and regional segmentation.",
    ],
    recruiterText:
      "Data analysis project that demonstrates the ability to integrate external APIs, handle large volumes of information with Pandas and deliver a functional analytical interface in Streamlit. It brings collection, filters, visualization and export together in a practical tool.",
  },
};

const PROJECTS_EN: Project[] = ORDERED_PROJECTS_PT.map((project) => ({
  ...project,
  ...PROJECT_TRANSLATIONS_EN[project.id],
}));

const EXPERIENCES_EN: Experience[] = [
  {
    ...EXPERIENCES_PT[0],
    role: "Full Stack Developer",
    employmentType: "Full-time",
    period: "May 2024 - present",
    location: "Remote",
    description: [
      "Software company that develops systems, platforms and automations for companies in different segments.",
      "Full stack developer who became the team problem solver. I joined an 8-person team, reporting to the project manager and CTO. In practice, I became a reference for solving problems beyond the strict technical scope: I worked in development, AI automation, sales and client prospecting, always with autonomy. I delivered code, created automations for the commercial team, sold software and managed servers.",
    ],
    highlights: [
      "Built frontend with Angular and backend with Next.js and GraphQL. Delivered Moontech institutional website and worked on Apolo, an ISO 9001 quality monitoring system for industry.",
      "Built AI automations integrated with the CRM (HubSpot) to qualify leads, generate automatic proposals, answer customers and support post-sales.",
      "Worked on active and passive client prospecting, qualified leads and scheduled meetings that resulted in software sales.",
      "Managed own servers with Docker and AWS. Deployment, maintenance and automations running in production.",
      "Used Python and Streamlit to turn internal data into visualizations that supported team decisions.",
      "Participated directly in the company technical and commercial decisions, with frequent contact with the CTO.",
    ],
    logoAlt: "Moontech logo",
  },
  {
    ...EXPERIENCES_PT[1],
    role: "Full Stack Developer | Process Automation",
    employmentType: "Full-time",
    period: "Apr 2020 - Feb 2022 · 1 yr 11 mos",
    location: "Itajuba, Minas Gerais, Brazil · On-site",
    description: [
      "Digitization and automation of administrative, commercial and operational processes, focused on reducing manual work, organizing data and improving company efficiency.",
    ],
    highlights: [
      "Developed automations with Python, JavaScript, Google Sheets, APIs and integrations between digital tools.",
      "Created internal systems for finance, inventory, operations and management support.",
      "Automated manual tasks, social media and commercial flows with generative AI.",
      "Built a WhatsApp bot integrated with OpenClaw for service and internal processes.",
    ],
    skills:
      "Python, JavaScript, Automation, Generative AI, APIs, Google Sheets, WhatsApp Bot, Internal Systems and Operational Data.",
    logoAlt: "Pro-Saude Materiais Odontomedicos logo",
  },
  {
    ...EXPERIENCES_PT[2],
    company: "(Junior Enterprise) byron.solutions",
    role: "Full Stack Developer",
    employmentType: "Full-time",
    period: "Apr 2020 - Nov 2021 · 1 yr 8 mos",
    location: "Itajuba, Minas Gerais, Brazil · Remote",
    description: [
      "Junior software house focused on developing websites, web applications and digital solutions for companies.",
    ],
    highlights: [
      "Developed websites, landing pages, web systems, backend, CRUD logic and REST API integrations.",
      "Version control with Git/GitHub, requirements discovery, backlog organization in Trello and prototyping in Figma.",
      "Communication between clients and developers to turn business needs into technical deliveries.",
      "Experience with Product Owner work, project management, UX and consultative digital solution sales.",
    ],
    skills:
      "Full Stack, REST APIs, Git/GitHub, Product, Project Management, Figma, UX and Digital Solutions.",
    logoAlt: "byron.solutions logo",
  },
  {
    ...EXPERIENCES_PT[3],
    role: "Volunteer Teacher",
    employmentType: "Full-time",
    period: "Mar 2019 - Feb 2021 · 2 yrs",
    location: "Itajuba, Minas Gerais, Brazil",
    description: [
      "CAAI is an assistance course with the mission of transforming lives through education.",
      "I taught Text Interpretation in this college entrance preparation course, with an average of 180 students around 18 years old.",
    ],
    logoAlt: "CAAI logo",
  },
];

const EDUCATION_EN: EducationContent = {
  degree: "Bachelor of Computer Science",
  institution: "Federal University of Itajuba (UNIFEI)",
  period: "2020 to 2025",
  description:
    "Complete academic foundation in computing fundamentals, software engineering, algorithms, databases, networks and artificial intelligence.",
  achievements: [
    "Practical projects with multidisciplinary teams",
    "Final thesis in full stack development",
    "Active participation in laboratories and academic initiatives",
  ],
  postgrad: {
    degree: "Postgraduate Specialization in Applied AI Engineering",
    institution: "UNIPDS (degree issued by Anhanguera)",
    period: "Nov 2026 - Nov 2027",
    status: "In progress",
    description:
      "Hands-on specialization in Generative AI, LLMs, RAG, autonomous agents, and production AI system architecture.",
    highlights: [],
  },
  languages: [
    { name: "Portuguese", level: "Native" },
    { name: "English", level: "Advanced" },
  ],
};

const LINKEDIN_EXPERIENCES_PT: Experience[] = [
  {
    role: "Software & AI Engineer",
    company: "Junta Já Brasil",
    employmentType: "Tempo integral",
    period: "jun. de 2026 - o momento",
    location: "Rio de Janeiro, Brasil · Remoto",
    isCurrentRole: true,
    description: [
      "SaaS de gestão financeira pessoal com IA em produção, com mais de 150 usuários pagantes em novembro de 2026. Em equipe, atuo na engenharia de ponta a ponta: arquitetura, back-end, front-end, engenharia de IA, infraestrutura e integrações.",
    ],
    highlights: [
      "Reduzi de horas para menos de 2 minutos a organização de faturas e extratos, com pipeline de OCR, LLMs (Gemini, Vertex AI) e Structured Outputs. Mais de 1.000 documentos processados.",
      "Alcancei 91,6% de precisão na extração e categorização de transações, com normalização, deduplicação e validações determinísticas no PostgreSQL. Divergências vão para revisão humana (Human-in-the-Loop).",
      "Criei o Ari, agente de IA no app e no WhatsApp usado por cerca de 100 usuários por mês. Responde sobre gastos, dá dicas de economia e recebe o PDF da fatura. Usa Function Calling com LangChain, grounding nos dados reais via API, gestão de context window, embeddings e busca semântica.",
      "Implementei segurança de IA no sistema: guardrails que impedem a IA de citar valores sem validação, defesa contra jailbreak e prompt injection e least privilege nas ferramentas dos agentes.",
      "Mantive o custo em R$ 0,42 por documento, com cache, fallback entre modelos e teto mensal. Observabilidade de LLMs no Langfuse: precisão, latência P95, tokens, custo e erros.",
      "Reduzi rotinas operacionais de 1 hora para cerca de 10 minutos com servidores MCP com mais de 20 ferramentas, que conectam agentes de código (Claude Code, Codex, Cursor) a Google Cloud, Cloudflare, Git, CI/CD e Meta Business. Engenharia de harness.",
      "Back-end com Python, FastAPI, SQLAlchemy e Celery. Front-end com Next.js, React e TypeScript. CI/CD com GitHub Actions e deploy no Cloud Run. Integrei WhatsApp e Stripe para pagamentos.",
    ],
    techTags: [
      "Engenharia de IA",
      "IA Generativa",
      "LLMs",
      "Agentes de IA",
      "Function Calling",
      "Guardrails",
      "Grounding",
      "Prompt Injection",
      "Embeddings",
      "LLM Observability",
      "MCP",
      "LangChain",
      "Langfuse",
      "OCR",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Next.js",
      "TypeScript",
      "Google Cloud",
    ],
    logoImage: "/images/experiences/junta-ja.png",
    logoAlt: "Logo de Junta Já Brasil",
    logoFit: "contain",
  },
  {
    role: "AI Response Evaluator | LLM Evaluation",
    company: "Turing",
    employmentType: "Freelance",
    period: "set. de 2026 - o momento",
    location: "Palo Alto, Califórnia, Estados Unidos · Remoto",
    isCurrentRole: true,
    description: [
      "Avaliação de LLMs para a Turing, empresa dos EUA que trabalha com os principais laboratórios de IA no avanço de modelos de fronteira. No projeto “Small Business Owners (AI response evaluation)”, comparo respostas de chatbots de IA em casos reais de pequenas empresas: finanças, contabilidade, marketing e operação. Trabalho em português e inglês.",
    ],
    highlights: [
      "Entrego mais de 30 avaliações por semana, com taxa de aprovação acima de 85% nas revisões e elogios dos gestores.",
      "Reduzi o registro das avaliações na planilha de controle de 1h a 1h30 para 2 a 3 minutos, com um agente de IA que automatiza o cadastro usando scripts em Python, Codex e o MCP do Google Drive.",
      "Comparo mais de 5 LLMs e agentes (GPT, Gemini, Claude, Muse da Meta AI, Claude Code e Codex) por precisão, utilidade e clareza, em conversas de até 5 turnos com planilhas, PDFs e imagens, e envio feedback estruturado e avaliações comparativas.",
      "Crio prompts de negócio realistas e específicos por domínio para testar os limites de cada modelo.",
      "Uso agentes de código (Claude Code e Codex) com skills, hooks e MCP, e leio as informações de depuração dos modelos para entender falhas.",
    ],
    techTags: [
      "LLM Evaluation",
      "Prompt Engineering",
      "GPT",
      "Gemini",
      "Claude",
      "Meta AI",
      "Python",
      "MCP",
      "Codex",
      "Claude Code",
      "Análise de negócios",
    ],
    logoImage: "/images/experiences/turing.png",
    logoAlt: "Logo de Turing",
    logoFit: "cover",
  },
  {
    role: "Desenvolvedor Full Stack com foco em IA Aplicada",
    company: "Moontech",
    employmentType: "Tempo integral",
    period: "mai. de 2024 - jun. de 2026 · 2 anos 2 meses",
    location: "Itajubá, Minas Gerais, Brasil · Remoto",
    description: [
      "Fábrica de software. Desenvolvi sistemas full stack com IA aplicada (LLMs, agentes de IA e RAG) para clientes como uma multinacional de mobilidade urbana e uma indústria alimentícia.",
    ],
    highlights: [
      "Reduzi de 3 a 4 horas para cerca de 1 minuto a geração de relatórios de uma multinacional de mobilidade urbana, com plataforma de dados e dashboard com agente de IA usado por mais de 20 gestores e técnicos. Liderei o desenvolvimento por cerca de 1 ano em um time de 4 pessoas (PO, back-end, front-end e eu). Coordenei os 2 desenvolvedores, organizei as sprints (Scrum) e participei da arquitetura.",
      "Em um sistema web de rastreabilidade de lotes para uma indústria alimentícia, usado por mais de 15 funcionários, a busca do histórico de um lote caiu de 2 a 4 horas para 2 a 3 minutos. O sistema substituiu planilhas, registra o controle de qualidade da ISO 9001 com fotos como prova e facilitou os relatórios da auditoria ISO 9001, na qual a empresa foi aprovada. Atuei no front-end, no back-end, no banco de dados e no agente de IA que consulta o PostgreSQL com Tool Calling e consultas parametrizadas.",
      "Reduzi registros com correção manual de 25 a 30% para menos de 3%, eliminando 4 a 6 horas semanais de retrabalho, com uma etapa de LLM que padroniza e categoriza os dados antes de salvar no banco.",
      "Reduzi o consumo de tokens em cerca de 42% com otimização de prompts e contexto, JSON enxuto e roteamento de tarefas simples para modelos mais leves, monitorado no Langfuse.",
      "Desenvolvi pipelines de RAG com LangChain, LangGraph, embeddings, chunking e pgvector, integrando OpenAI, Claude e Gemini.",
    ],
    techTags: [
      "Python",
      "FastAPI",
      "Streamlit",
      "Node.js",
      "Express",
      "TypeScript",
      "React",
      "Next.js",
      "Angular",
      "GraphQL",
      "PostgreSQL",
      "pgvector",
      "LangChain",
      "LangGraph",
      "RAG",
      "Langfuse",
      "OpenAI",
      "Claude",
      "Gemini",
      "Docker",
      "AWS",
    ],
    logoImage: "/images/experiences/moontech.jpeg",
    logoAlt: "Logo de Moontech",
    logoFit: "cover",
  },
  {
    role: "Desenvolvedor Full Stack e Assistente Administrativo",
    company: "Pró-Saúde Itajubá",
    employmentType: "Meio período",
    period: "nov. de 2021 - mai. de 2024 · 2 anos 7 meses",
    location: "Itajubá, Minas Gerais, Brasil · No local",
    description: [
      "Loja de produtos médicos, ortopédicos e hospitalares em Itajubá (MG). Função multidisciplinar: desenvolvimento de sistemas, site e marketing digital, além de vendas no balcão e rotinas administrativas.",
    ],
    highlights: [
      "Eliminei a mensalidade de um software de estoque terceirizado com um sistema de estoque próprio e criei o primeiro controle financeiro da loja. Foram dois sistemas web completos (front-end e back-end) com React e TypeScript, usados pela equipe de 3 pessoas.",
      "Desenvolvi e otimizei o site da loja (prosaudeitajuba.com.br) com SEO, Google Analytics, Google Meu Negócio, Cloudflare e GCP, melhorando a posição da loja nas buscas do Google por palavras-chave dos produtos, acompanhada por cliques, visitas e KPIs.",
      "Criei agentes de IA com LLMs, skills de copywriting e MCP para automatizar a criação de posts do Instagram e do Facebook, aplicando automação com IA generativa e engenharia de prompts ao marketing digital e às redes sociais da loja.",
    ],
    techTags: [
      "React",
      "TypeScript",
      "SEO",
      "Google Analytics",
      "Google Meu Negócio",
      "Cloudflare",
      "GCP",
      "IA Generativa",
      "LLMs",
      "Agentes de IA",
      "Skills",
      "MCP",
      "Engenharia de Prompts",
      "Automação",
      "Copywriting",
      "Marketing Digital",
      "Social Media",
      "Instagram",
      "Facebook",
    ],
    logoImage: "/images/experiences/prosaude.jpg",
    logoAlt: "Logo de Pró-Saúde Itajubá",
    logoFit: "cover",
  },
  {
    role: "Desenvolvedor Full Stack | Automação, Produto e APIs",
    company: "byron.solutions",
    employmentType: "Tempo integral",
    period: "abr. de 2020 - nov. de 2021 · 1 ano 8 meses",
    location: "Itajubá, MG · Remoto",
    description: [
      "Atuei como Desenvolvedor Full Stack na byron.solutions, Empresa Júnior de TI da UNIFEI que funciona como fábrica de software. Desenvolvi sistemas web, aplicativos móveis, e-commerces, sites institucionais e landing pages para clientes de pequeno, médio e grande porte. Participei de todo o ciclo de desenvolvimento, do levantamento de requisitos à implementação e entrega.",
    ],
    highlights: [
      "Contribuí para 35% de aumento nas vendas de uma marca de semijoias e para sua expansão a outros estados, trocando pedidos manuais pelo WhatsApp por um e-commerce com checkout Mercado Pago.",
      "Aumentei a visibilidade de um corretor de imóveis no Google com um site otimizado para SEO, gerando mais visitas e contatos de potenciais clientes.",
      "Desenvolvi e integrei APIs REST em Node.js, com operações CRUD e comunicação entre front-end e back-end.",
      "Criei interfaces web responsivas com React, TypeScript, JavaScript, HTML e CSS, com foco em experiência do usuário (UX) e design de interfaces (UI).",
      "Desenvolvi aplicativos móveis multiplataforma para Android e iOS com Flutter e Dart.",
      "Levantei requisitos e defini escopo em reuniões com os clientes, e prototipei interfaces e fluxos de navegação no Figma antes do desenvolvimento.",
      "Organizei backlog, prioridades e prazos das entregas com Git, GitHub e Trello.",
    ],
    techTags: [
      "Desenvolvimento Full Stack",
      "JavaScript",
      "TypeScript",
      "React",
      "Node.js",
      "APIs REST",
      "CRUD",
      "Flutter",
      "Dart",
      "HTML",
      "CSS",
      "SEO",
      "E-commerce",
      "Mercado Pago",
      "UX/UI Design",
      "Figma",
      "Levantamento de Requisitos",
      "Git",
      "GitHub",
      "Trello",
    ],
    logoImage: "/images/experiences/byron.jpeg",
    logoAlt: "Logo de byron.solutions",
    logoFit: "cover",
  },
  {
    role: "Professor Voluntário",
    company: "CAAI - Curso Assistencial Amigos de Itajubá",
    employmentType: "Voluntário",
    period: "mar. de 2019 - fev. de 2021 · 2 anos",
    location: "Itajubá, MG",
    description: [
      "Atuei por dois anos como professor voluntário em um curso preparatório assistencial para estudantes que buscavam ingressar no ensino superior.",
      "Essa experiência consolidou comunicação clara, didática, escuta ativa e capacidade de traduzir conceitos complexos para públicos diversos, habilidades que aplico hoje no alinhamento com áreas não técnicas e mentoria.",
    ],
    highlights: [
      "Dois anos de docência voluntária na preparação de estudantes para o ensino superior.",
      "Comunicação técnica acessível, mentoria e tradução de temas complexos em explicações práticas.",
    ],
    techTags: ["Ensino", "Mentoria", "Comunicação", "Liderança"],
    logoImage: "/images/experiences/caai.jpeg",
    logoAlt: "Logo do CAAI",
    logoFit: "cover",
  },
];

const LINKEDIN_EDUCATION_PT: EducationContent = {
  degree: "Bacharelado em Ciência da Computação",
  institution: "Universidade Federal de Itajubá (UNIFEI)",
  period: "2020 - dez. de 2025",
  description:
    "Base sólida em engenharia de software, algoritmos, estruturas de dados, bancos de dados, inteligência artificial, redes de computadores e arquitetura de sistemas. Durante a graduação, desenvolvi projetos acadêmicos e práticos com foco em desenvolvimento full stack, IA aplicada, automação, análise de dados, dashboards e sistemas inteligentes.",
  achievements: [
    "Professor voluntário no CAAI (2019–2021)",
    "Desenvolvedor Full Stack na byron.solutions (Empresa Júnior)",
    "Projetos práticos com IA Aplicada, RAG, LLMs e análise de dados",
  ],
  postgrad: {
    degree: "Pós-graduação Lato Sensu em Engenharia de IA Aplicada",
    institution: "UNIPDS (diploma emitido pela Anhanguera)",
    period: "nov. de 2026 - nov. de 2027",
    status: "Em andamento",
    description:
      "Especialização prática em IA Generativa, LLMs, RAG, agentes autônomos e arquitetura de sistemas com IA em produção, com projetos em JavaScript/TypeScript e Python.",
    highlights: [
      "LLMs e APIs de IA: OpenAI, Anthropic, Gemini, Ollama e Prompt Engineering",
      "RAG com PostgreSQL: embeddings, busca semântica, busca híbrida e Agentic RAG",
      "Agentes e Multi-Agent: Function Calling, ReAct, LangChain, LangGraph, CrewAI e ADK",
      "Servidores MCP integrados a APIs, bancos de dados e frontend",
      "Arquitetura, observabilidade e fine-tuning: model routing, cache semântico, guardrails, HITL e LoRA/PEFT",
      "IA para DevOps e Responsible AI: Kubernetes, Terraform, CI/CD e AIOps",
    ],
  },
  languages: [
    { name: "Português", level: "Fluente ou nativo" },
    { name: "Inglês", level: "Avançado" },
  ],
};

const LINKEDIN_EXPERIENCES_EN: Experience[] = [
  {
    role: "Software & AI Engineer",
    company: "Junta Já Brasil",
    employmentType: "Full-time",
    period: "Jun 2026 - Present",
    location: "Rio de Janeiro, Brazil · Remote",
    isCurrentRole: true,
    description: [
      "Personal finance SaaS with AI in production and more than 150 paying users as of November 2026. I work with the team across architecture, back end, front end, AI engineering, infrastructure, and integrations.",
    ],
    highlights: [
      "Cut the time to organize credit card bills and bank statements from hours to under 2 minutes using OCR, LLMs (Gemini and Vertex AI), and Structured Outputs. Processed more than 1,000 documents.",
      "Reached 91.6% accuracy in transaction extraction and categorization with normalization, deduplication, and deterministic validation in PostgreSQL. Discrepancies go to human review (Human-in-the-Loop).",
      "Built Ari, an AI agent in the app and on WhatsApp used by about 100 users per month. It answers spending questions, offers savings tips, and accepts credit card bill PDFs. It uses function calling with LangChain, grounding in real data via APIs, context window management, embeddings, and semantic search.",
      "Implemented guardrails that prevent the AI from quoting unverified amounts, defenses against jailbreaks and prompt injection, and least-privilege access for agent tools.",
      "Kept costs at BRL 0.42 per document with caching, model fallback, and a monthly cap. Tracked accuracy, P95 latency, tokens, cost, and errors in Langfuse.",
      "Cut operational routines from 1 hour to about 10 minutes using harness engineering and MCP servers with more than 20 tools that connect coding agents (Claude Code, Codex, Cursor) to Google Cloud, Cloudflare, Git, CI/CD, and Meta Business.",
      "Built the back end with Python, FastAPI, SQLAlchemy, and Celery, and the front end with Next.js, React, and TypeScript. Used GitHub Actions for CI/CD and deployed to Cloud Run. Integrated WhatsApp and Stripe payments.",
    ],
    techTags: [
      "AI Engineering",
      "Generative AI",
      "LLMs",
      "AI Agents",
      "Function Calling",
      "Guardrails",
      "Grounding",
      "Prompt Injection",
      "Embeddings",
      "LLM Observability",
      "MCP",
      "LangChain",
      "Langfuse",
      "OCR",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Next.js",
      "TypeScript",
      "Google Cloud",
    ],
    logoImage: "/images/experiences/junta-ja.png",
    logoAlt: "Junta Já Brasil logo",
    logoFit: "contain",
  },
  {
    role: "AI Response Evaluator | LLM Evaluation",
    company: "Turing",
    employmentType: "Freelance",
    period: "Sep 2026 - Present",
    location: "Palo Alto, California, United States · Remote",
    isCurrentRole: true,
    description: [
      "Evaluate LLMs for Turing, a US company that works with leading AI labs to advance frontier models. In the “Small Business Owners (AI response evaluation)” project, I compare AI chatbot responses in real small-business scenarios involving finance, accounting, marketing, and operations. I work in Portuguese and English.",
    ],
    highlights: [
      "Deliver more than 30 evaluations per week with a review approval rate above 85% and positive feedback from managers.",
      "Cut evaluation logging from 60–90 minutes to 2–3 minutes using an AI agent that automates spreadsheet entry with Python scripts, Codex, and Google Drive MCP.",
      "Compare more than five LLMs and agents (GPT, Gemini, Claude, Meta AI’s Muse, Claude Code, and Codex) for accuracy, usefulness, and clarity in conversations of up to five turns with spreadsheets, PDFs, and images. Submit structured feedback and comparative evaluations.",
      "Write realistic, domain-specific business prompts to test each model’s limits.",
      "Use coding agents (Claude Code and Codex) with skills, hooks, and MCP, and review model debugging information to understand failures.",
    ],
    techTags: [
      "LLM Evaluation",
      "Prompt Engineering",
      "GPT",
      "Gemini",
      "Claude",
      "Meta AI",
      "Python",
      "MCP",
      "Codex",
      "Claude Code",
      "Business Analysis",
    ],
    logoImage: "/images/experiences/turing.png",
    logoAlt: "Turing logo",
    logoFit: "cover",
  },
  {
    role: "Full Stack Developer | Applied AI",
    company: "Moontech",
    employmentType: "Full-time",
    period: "May 2024 - Jun 2026 · 2 years 2 months",
    location: "Itajubá, Minas Gerais, Brazil · Remote",
    description: [
      "At a software development firm, I built full stack systems with applied AI (LLMs, AI agents, and RAG) for clients including a multinational urban mobility company and a food manufacturer.",
    ],
    highlights: [
      "Cut report generation from 3–4 hours to about 1 minute for a multinational urban mobility company with a data platform and dashboard featuring an AI agent used by more than 20 managers and technicians. Led development for about a year on a four-person team (a product owner, a back-end developer, a front-end developer, and me). Coordinated both developers, organized Scrum sprints, and contributed to the architecture.",
      "Cut batch history lookup from 2–4 hours to 2–3 minutes with a web-based traceability system used by more than 15 employees at a food manufacturer. It replaced spreadsheets, captured photographic evidence for ISO 9001 quality control, and simplified reporting for the ISO 9001 audit, which the company passed. I worked on the front end, back end, database, and an AI agent that queries PostgreSQL through tool calling and parameterized queries.",
      "Reduced records requiring manual correction from 25–30% to under 3%, eliminating 4–6 hours of weekly rework with an LLM step that standardizes and categorizes data before saving it.",
      "Reduced token usage by about 42% by optimizing prompts and context, using compact JSON, and routing simpler tasks to lighter models. Monitored usage in Langfuse.",
      "Built RAG pipelines with LangChain, LangGraph, embeddings, chunking, and pgvector, integrating OpenAI, Claude, and Gemini.",
    ],
    techTags: [
      "Python",
      "FastAPI",
      "Streamlit",
      "Node.js",
      "Express",
      "TypeScript",
      "React",
      "Next.js",
      "Angular",
      "GraphQL",
      "PostgreSQL",
      "pgvector",
      "LangChain",
      "LangGraph",
      "RAG",
      "Langfuse",
      "OpenAI",
      "Claude",
      "Gemini",
      "Docker",
      "AWS",
    ],
    logoImage: "/images/experiences/moontech.jpeg",
    logoAlt: "Moontech logo",
    logoFit: "cover",
  },
  {
    role: "Full Stack Developer and Administrative Assistant",
    company: "Pró-Saúde Itajubá",
    employmentType: "Part-time",
    period: "Nov 2021 - May 2024 · 2 years 7 months",
    location: "Itajubá, Minas Gerais, Brazil · On-site",
    description: [
      "Medical, orthopedic, and hospital supply store in Itajubá, Minas Gerais. My role covered software development, the store website, digital marketing, counter sales, and administrative work.",
    ],
    highlights: [
      "Replaced a third-party inventory subscription with an in-house inventory system and built the store’s first system for tracking finances. The three-person team used both full stack web applications, built with React and TypeScript.",
      "Built and optimized the store website (prosaudeitajuba.com.br) with SEO, Google Analytics, Google Business Profile, Cloudflare, and GCP. Improved Google rankings for product keywords and tracked clicks, visits, and KPIs.",
      "Built AI agents with LLMs, copywriting skills, and MCP to automate Instagram and Facebook post creation. Applied generative AI automation and prompt engineering to the store’s digital marketing and social media.",
    ],
    techTags: [
      "React",
      "TypeScript",
      "SEO",
      "Google Analytics",
      "Google Business Profile",
      "Cloudflare",
      "GCP",
      "Generative AI",
      "LLMs",
      "AI Agents",
      "Skills",
      "MCP",
      "Prompt Engineering",
      "Automation",
      "Copywriting",
      "Digital Marketing",
      "Social Media",
      "Instagram",
      "Facebook",
    ],
    logoImage: "/images/experiences/prosaude.jpg",
    logoAlt: "Pró-Saúde Itajubá logo",
    logoFit: "cover",
  },
  {
    role: "Full Stack Developer | Automation, Product & APIs",
    company: "byron.solutions",
    employmentType: "Full-time",
    period: "Apr 2020 - Nov 2021 · 1 year 8 months",
    location: "Itajubá, Minas Gerais, Brazil · Remote",
    description: [
      "Worked as a Full Stack Developer at byron.solutions, UNIFEI’s student-run software development company. Built web systems, mobile apps, e-commerce stores, corporate websites, and landing pages for small, midsize, and large clients. Worked across the development lifecycle, from gathering requirements to implementation and delivery.",
    ],
    highlights: [
      "Contributed to a 35% sales increase for a fashion jewelry brand and helped it expand to other states by replacing manual WhatsApp orders with an online store and Mercado Pago checkout.",
      "Improved a real estate broker’s visibility on Google with an SEO-optimized website, generating more visits and inquiries from potential clients.",
      "Built and integrated REST APIs in Node.js for CRUD operations and communication between the front end and back end.",
      "Built responsive web interfaces using React, TypeScript, JavaScript, HTML, and CSS, with a focus on UX and UI design.",
      "Built cross-platform Android and iOS apps using Flutter and Dart.",
      "Gathered requirements and defined scope in client meetings, then prototyped interfaces and navigation flows in Figma before development.",
      "Managed the backlog, priorities, and delivery deadlines using Git, GitHub, and Trello.",
    ],
    techTags: [
      "Full Stack Development",
      "JavaScript",
      "TypeScript",
      "React",
      "Node.js",
      "REST APIs",
      "CRUD",
      "Flutter",
      "Dart",
      "HTML",
      "CSS",
      "SEO",
      "E-commerce",
      "Mercado Pago",
      "UX/UI Design",
      "Figma",
      "Requirements Gathering",
      "Git",
      "GitHub",
      "Trello",
    ],
    logoImage: "/images/experiences/byron.jpeg",
    logoAlt: "byron.solutions logo",
    logoFit: "cover",
  },
  {
    role: "Volunteer Teacher",
    company: "CAAI - Curso Assistencial Amigos de Itajubá",
    employmentType: "Volunteer",
    period: "Mar 2019 - Feb 2021 · 2 yrs",
    location: "Itajubá, MG, Brazil",
    description: [
      "Worked for two years as a volunteer teacher at a preparatory course supporting students entering higher education.",
      "This experience strengthened clear communication, mentoring, active listening, and explaining complex concepts to non-technical audiences.",
    ],
    highlights: [
      "Two years of volunteer teaching preparing students for university admission.",
      "Clear technical communication, mentoring, and breaking down complex subjects.",
    ],
    techTags: ["Teaching", "Mentoring", "Communication", "Leadership"],
    logoImage: "/images/experiences/caai.jpeg",
    logoAlt: "CAAI logo",
    logoFit: "cover",
  },
];

const LINKEDIN_EDUCATION_EN: EducationContent = {
  degree: "Bachelor's Degree in Computer Science",
  institution: "Federal University of Itajubá (UNIFEI)",
  period: "2020 - Dec 2025",
  description:
    "Solid foundation in software engineering, algorithms, data structures, databases, artificial intelligence, computer networks, and systems architecture. Throughout the degree, I built academic and production projects focused on full stack development, applied AI, automation, data analysis, and intelligent systems.",
  achievements: [
    "Volunteer teacher at CAAI (2019–2021)",
    "Full Stack Developer at byron.solutions (Junior Enterprise)",
    "Applied AI, RAG, LLMs, and data analysis projects",
  ],
  postgrad: {
    degree: "Postgraduate Specialization in Applied AI Engineering",
    institution: "UNIPDS (degree issued by Anhanguera)",
    period: "Nov 2026 - Nov 2027",
    status: "In progress",
    description:
      "Hands-on specialization in Generative AI, LLMs, RAG, autonomous agents, and production AI system architecture using JavaScript/TypeScript and Python.",
    highlights: [
      "LLMs & AI APIs: OpenAI, Anthropic, Gemini, Ollama, and Prompt Engineering",
      "RAG with PostgreSQL: embeddings, semantic search, hybrid search, and Agentic RAG",
      "Agents & Multi-Agent systems: Function Calling, ReAct, LangChain, LangGraph, CrewAI, and ADK",
      "Model Context Protocol (MCP) servers integrated with APIs, databases, and frontends",
      "Architecture, observability & fine-tuning: model routing, semantic cache, guardrails, HITL, and LoRA/PEFT",
      "AI for DevOps & Responsible AI: Kubernetes, Terraform, CI/CD, and AIOps",
    ],
  },
  languages: [
    { name: "Portuguese", level: "Native" },
    { name: "English", level: "Advanced" },
  ],
};

const NAV_LINKS_EN: NavLink[] = [
  { label: "Home", href: "#hero" },
  { label: "Projects", href: "/projetos" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const UI_PT: PortfolioUiContent = {
  metadata: {
    title: "Mateus Bonette | AI Engineer e Software Engineer, SP",
    description:
      "Mateus Bonette — AI Engineer e Software Engineer em São Paulo. AI Engineering, Harness Engineering, LLMs, RAG, agentes, MCP, Python, FastAPI, React e PostgreSQL.",
    ogTitle: "Mateus Bonette | AI Engineer e Software Engineer, SP",
    imageAlt: "Mateus Bonette — AI Engineer e Software Engineer",
  },
  language: {
    label: "Idioma",
    switchToPortuguese: "Mudar para português",
    switchToEnglish: "Mudar para inglês",
  },
  theme: {
    enableLight: "Ativar modo claro",
    enableDark: "Ativar modo escuro",
    lightTitle: "Modo claro",
    darkTitle: "Modo escuro",
  },
  common: {
    readMore: "Ver mais",
    readLess: "Ver menos",
    caseLabel: "Case",
    featuredProject: "Projeto em destaque",
    context: "Contexto",
    process: "Processo",
    result: "Resultado",
    viewDetails: "Ver detalhes",
    projectTechAria: (title) => `Tecnologias do projeto ${title}`,
    projectSummaryAria: (title) => `Resumo do case ${title}`,
    accessProjectAria: (title) => `Acessar projeto ${title}`,
  },
  hero: {
    downloadResume: "Baixar currículo",
    contact: "Entrar em contato",
    availability: "Remoto, híbrido ou presencial em qualquer lugar do Brasil e no exterior",
    scrollDown: "Role para baixo",
    scrollDownAria: "Rolar para baixo",
  },
  about: {
    eyebrow: "Sobre mim",
    titleStart: "AI Engineering, ",
    titleAccent: "Harness Engineering",
    titleEnd: " e software em produção.",
    graduationLabel: "Formação",
    graduationCaption: "Ciência da Computação · UNIFEI · 2025",
    graduationImageAlt: "Mateus Bonette na cerimônia de formatura da UNIFEI",
    pillars: [
      {
        title: "AI Engineering em produção",
        text: "Sistemas com LLMs, RAG, Agentic RAG, AI Agents e servidores Model Context Protocol (MCP) integrados a APIs, PostgreSQL e pgvector.",
      },
      {
        title: "Harness Engineering",
        text: "Controles de ferramentas, regras determinísticas, guardrails, Human-in-the-Loop (HITL), Langfuse e limites de custo para respostas verificáveis.",
      },
      {
        title: "Full stack ponta a ponta",
        text: "Do banco de dados e APIs REST/GraphQL em Python, FastAPI e Node.js até interfaces em React, Next.js, Angular e TypeScript.",
      },
      {
        title: "Infraestrutura e entrega",
        text: "Operação com Docker, Google Cloud (Cloud Run, Cloud SQL, Vertex AI), AWS, Cloudflare, testes automatizados e CI/CD via GitHub Actions.",
      },
      {
        title: "Visão de produto e negócio",
        text: "Como cofundador da Junta Já, participo das decisões técnicas, de produto, pagamentos e operação com mais de 100 usuários reais.",
      },
      {
        title: "Comunicação e mentoria",
        text: "Dois anos como professor voluntário no CAAI e contato direto com clientes na byron.solutions e Moontech facilitam o alinhamento entre times.",
      },
    ],
    paragraphs: [
      "Mateus Bonette é AI Engineer (Applied AI Engineer) e Software Engineer graduado em Ciência da Computação pela Universidade Federal de Itajubá (UNIFEI) e pós-graduando em Engenharia de IA Aplicada pela UNIPDS. Especializado em AI Engineering e Harness Engineering, projeta e coloca em produção aplicações com Generative AI, LLMs, RAG, AI Agents, Tool Calling e servidores MCP integrados a APIs em Python, FastAPI, TypeScript, React e bancos PostgreSQL/pgvector. É cofundador da Junta Já Brasil, SaaS financeiro com mais de 100 usuários, onde construiu pipeline com OCR, Gemini e Vertex AI com mais de 1.000 faturas processadas e precisão acima de 90%, assistente Ari no WhatsApp e servidores MCP com cerca de 80 ferramentas. Na Moontech, liderou plataforma de dados reduzindo relatórios de 3–4 horas para 1 minuto e digitalizou sistema aprovado em auditoria ISO 9001 com agente RAG e Langfuse.",
      "Está aberto a posições remotas, híbridas ou presenciais no Brasil e no exterior como AI Engineer, Applied AI Engineer, Generative AI Engineer, LLM Engineer, AI Agent Engineer, Python Backend Engineer ou Full Stack Software Engineer.",
    ],
  },
  value: {
    eyebrow: "Como trabalho",
    titleStart: "AI Engineering e ",
    titleAccent: "Harness Engineering",
    titleEnd: " orientados a produto.",
    intro:
      "Aplicar IA em produção vai além de prompts: combina AI Engineering com Harness Engineering para garantir validação determinística, observabilidade de custos e confiabilidade operacional.",
    previousAria: "Ver card anterior",
    nextAria: "Ver próximo card",
    points: [
      "AI Engineering",
      "Harness Engineering",
      "Engenharia Full Stack",
      "Comunicação técnica",
    ],
    cards: [
      {
        title: "AI Engineering aplicado",
        text: "Arquiteturas com LLMs, RAG, embeddings em pgvector, LangChain, LangGraph e servidores MCP conectando modelos a APIs e bancos de dados reais.",
        tag: "AI Engineering",
      },
      {
        title: "Harness Engineering e HITL",
        text: "Separo o que é interpretação de LLM do que exige regra determinística em código, usando schemas JSON, guardrails, Tool Calling estrito e revisão humana (HITL).",
        tag: "Harness",
      },
      {
        title: "Observabilidade e FinOps",
        text: "Acompanho tokens, latência, taxa de erro, cache de documentos, fallback entre modelos e limites mensais de gasto com Langfuse e telemetria própria.",
        tag: "Observabilidade",
      },
      {
        title: "Software ponta a ponta",
        text: "APIs tipadas em Python/FastAPI e Node.js, frontends em React, Next.js e Angular, testes automatizados e deploy contínuo com Docker, Google Cloud e AWS.",
        tag: "Full Stack",
      },
    ],
    desktopSummary:
      "Em cada sistema, AI Engineering entrega capacidade de interpretação e síntese, enquanto Harness Engineering garante previsibilidade, testes, auditabilidade e custo controlado.",
    mobileSummary:
      "Combino AI Engineering com Harness Engineering para entregar IA previsível e auditável.",
    readSummary: "Ler resumo",
    hideSummary: "Esconder resumo",
    mobileSummaryExpanded:
      "Em cada sistema, AI Engineering entrega interpretação e síntese, enquanto Harness Engineering garante previsibilidade, testes e custo controlado em produção.",
  },
  skills: {
    eyebrow: "Stack técnica",
    titleStart: "AI Engineering, ",
    titleAccent: "Harness Engineering",
    titleEnd: " e full stack.",
    description:
      "Stack organizada com foco em AI Engineering e Harness Engineering em produção, sustentada por backend Python/Node.js, frontend moderno e infraestrutura em nuvem.",
    filterLabel: "Filtrar por área",
    featuredAreasLabel: "Especialidades principais",
    otherAreasLabel: "Engenharia, nuvem e produto",
    featuredBadge: "Foco",
    allLabel: "Todas as tecnologias",
    swipeLabel: "Deslize",
    areasLabel: "áreas",
    skillsLabel: "tecnologias",
    itemsLabel: "itens",
    masteryLabel: "uso",
    groups: [
      {
        id: "ai-engineering",
        title: "AI Engineering: Modelos, Agentes & Coding",
        summary: "Modelos de fronteira, agentes de código, multiagentes, treinamento, otimização e orquestração em produção.",
        items: [
          {
            id: "applied-ai",
            name: "Applied AI Engineering",
            description: "Arquitetura e entrega de sistemas de IA aplicados a problemas reais de produto e operação.",
          },
          {
            id: "llms",
            name: "Generative AI Engineering",
            description: "Engenharia de modelos generativos para extração estruturada, classificação e síntese em produção.",
          },
          {
            id: "anthropic",
            name: "Claude",
            description: "Integração de modelos Claude em fluxos de análise técnica, código e raciocínio complexo.",
          },
          {
            id: "claude-code",
            name: "Claude Code",
            description: "Desenvolvimento assistido em terminal com agentes autônomos, hooks, skills e servidores MCP.",
          },
          {
            id: "openai",
            name: "GPT (OpenAI)",
            description: "Uso de modelos GPT, embeddings e chamadas de função em fluxos de produção.",
          },
          {
            id: "codex",
            name: "Codex",
            description: "Automação de engenharia de software, refatoração e revisões técnicas com OpenAI Codex.",
          },
          {
            id: "gemini",
            name: "Gemini",
            description: "Processamento multimodal de documentos, código, OCR e extração estruturada com Google Gemini.",
          },
          {
            id: "antigravity",
            name: "Google Antigravity",
            description: "Fluxos agênticos de desenvolvimento, orquestração de skills e automação de engenharia com Antigravity.",
          },
          {
            id: "cursor",
            name: "Cursor",
            description: "Desenvolvimento acelerado por IA com regras de projeto, agentes de edição e contexto de codebase.",
          },
          {
            id: "grok",
            name: "Grok",
            description: "Uso de modelos Grok (xAI) para análise técnica, síntese e avaliação comparativa de LLMs.",
          },
          {
            id: "openrouter",
            name: "OpenRouter",
            description: "Gateway unificado para roteamento multi-provedor, fallback automático e comparação de modelos.",
          },
          {
            id: "ollama",
            name: "Ollama",
            description: "Execução local de modelos open-weight para testes, prototipagem e ambientes privados.",
          },
          {
            id: "vertex-ai",
            name: "Vertex AI",
            description: "Execução gerenciada de modelos no Google Cloud com controle de cota e segurança.",
          },
          {
            id: "huggingface",
            name: "Hugging Face",
            description: "Modelos, tokenizers e datasets abertos para NLP, embeddings e fine-tuning.",
          },
          {
            id: "ai-agents",
            name: "AI Agents & Multi-Agent",
            description: "Agentes autônomos e sistemas cooperativos com roteamento, memória e execução de tarefas.",
          },
          {
            id: "browser-agents",
            name: "Browser Agents",
            description: "Agentes autônomos de navegação web para coleta, automação de tarefas e validação visual.",
          },
          {
            id: "langchain",
            name: "LangChain",
            description: "Pipelines de ingestão, indexação, recuperação contextual e cadeias com ferramentas.",
          },
          {
            id: "langgraph",
            name: "LangGraph",
            description: "Grafos com estado e transições explícitas para fluxos multiagente auditáveis.",
          },
          {
            id: "crewai-adk",
            name: "CrewAI & Agent ADK",
            description: "Orquestração de agentes especializados por papéis e fluxos coordenados.",
          },
          {
            id: "finetuning-lora",
            name: "Model Training & Fine-Tuning",
            description: "Treinamento e adaptação eficiente de modelos (LoRA & PEFT) para domínios específicos.",
          },
          {
            id: "model-optimization",
            name: "Model Optimization",
            description: "Otimização de latência, throughput, custo por inferência e qualidade de resposta em produção.",
          },
          {
            id: "model-routing",
            name: "Model Routing & Semantic Cache",
            description: "Seleção dinâmica de modelos por complexidade e cache semântico para reduzir latência e custo.",
          },
        ],
      },
      {
        id: "rag-prompting",
        title: "RAG, Busca, Prompting & Contexto",
        summary: "Recuperação híbrida e contextual, chunking, embeddings, OCR, otimização de prompts e gestão de tokens.",
        items: [
          {
            id: "rag",
            name: "Retrieval-Augmented Generation (RAG)",
            description: "Pipelines de recuperação semântica, busca híbrida e Agentic RAG fundamentados em dados reais.",
          },
          {
            id: "contextual-retrieval",
            name: "Contextual Retrieval",
            description: "Enriquecimento contextual de trechos antes da indexação para elevar a precisão da busca.",
          },
          {
            id: "bm25",
            name: "BM25",
            description: "Busca lexical por relevância combinada com vetores para recuperação híbrida de alta precisão.",
          },
          {
            id: "reranking",
            name: "Re-ranking",
            description: "Reordenação semântica dos resultados recuperados para priorizar os trechos mais relevantes ao LLM.",
          },
          {
            id: "text-chunking",
            name: "Text Chunking",
            description: "Estratégias de chunking semântico, estrutural e com sobreposição para documentos longos.",
          },
          {
            id: "embeddings",
            name: "Embeddings",
            description: "Vetorização semântica de documentos, consultas e metadados para busca por similaridade.",
          },
          {
            id: "vector-databases",
            name: "Vector Databases",
            description: "Indexação vetorial, filtros híbridos e busca aproximada em escala com pgvector e stores vetoriais.",
          },
          {
            id: "multimodal-ocr",
            name: "Optical Character Recognition (OCR)",
            description: "Leitura automatizada de PDFs, faturas, extratos e imagens com extração estruturada.",
          },
          {
            id: "firecrawl",
            name: "Firecrawl",
            description: "Crawling e extração de páginas web em Markdown limpo pronto para pipelines de RAG e agentes.",
          },
          {
            id: "prompt-engineering",
            name: "Prompt Engineering",
            description: "Prompts versionados com saída estrita em JSON Schema e consistência entre execuções.",
          },
          {
            id: "system-prompt-design",
            name: "System Prompt Design",
            description: "Especificação clara de papel, limites, políticas de uso de ferramentas e formato de resposta.",
          },
          {
            id: "prompt-optimization",
            name: "Prompt Optimization",
            description: "Iteração orientada a métricas e evals para reduzir falhas, alucinações e consumo de tokens.",
          },
          {
            id: "textgrad",
            name: "TextGrad",
            description: "Otimização automática de prompts e pipelines de IA usando feedback textual estruturado.",
          },
          {
            id: "token-management",
            name: "Tokenization & Token Management",
            description: "Análise de tokenização, orçamento de tokens e controle de custo por requisição e sessão.",
          },
          {
            id: "context-window",
            name: "Context Window & Context Length",
            description: "Gestão de janelas longas, compactação de histórico e controle de perda de atenção no contexto.",
          },
        ],
      },
      {
        id: "harness-engineering",
        title: "Harness Engineering: Confiabilidade e Controle",
        summary: "Contratos de ferramentas, MCP, skills, hooks, guardrails, supervisão humana, evals e controle de custos.",
        items: [
          {
            id: "harness-arch",
            name: "Harness Engineering",
            description: "Arquitetura de controle de contexto, ferramentas e comportamento para evitar respostas não verificadas.",
          },
          {
            id: "agent-harness",
            name: "Agent Harness Engineering",
            description: "Infraestrutura de execução, isolamento, verificação e recuperação para agentes autônomos em produção.",
          },
          {
            id: "mcp",
            name: "MCP (Model Context Protocol)",
            description: "Servidores MCP conectados a APIs, bancos de dados, Google Cloud e Cloudflare.",
          },
          {
            id: "skills",
            name: "Skills",
            description: "Empacotamento modular de instruções, scripts e fluxos reutilizáveis para agentes de engenharia.",
          },
          {
            id: "hooks",
            name: "Hooks",
            description: "Gatilhos determinísticos no ciclo de vida de agentes para validação, auditoria e automação.",
          },
          {
            id: "guardrails",
            name: "Guardrails",
            description: "Camadas de proteção (guard), schemas JSON, normalização e bloqueio de saídas fora de política.",
          },
          {
            id: "context-engineering",
            name: "Context Engineering",
            description: "Seleção, compactação e injeção controlada de contexto e memória de longo prazo.",
          },
          {
            id: "hitl",
            name: "Human-in-the-Loop (HITL)",
            description: "Fluxos de aprovação e revisão humana em decisões críticas com rastreabilidade completa.",
          },
          {
            id: "hotl",
            name: "Human-on-the-Loop (HOTL)",
            description: "Supervisão contínua de agentes autônomos com alertas, telemetria e intervenção sob exceção.",
          },
          {
            id: "tool-calling",
            name: "Tool Calling & Contratos",
            description: "Execução tipada de ferramentas com validação de entrada/saída antes de responder ao usuário.",
          },
          {
            id: "deterministic-rules",
            name: "Regras Determinísticas vs. LLM",
            description: "Separação clara entre interpretação em linguagem natural e cálculos exatos em código.",
          },
          {
            id: "langfuse",
            name: "Langfuse & Observabilidade",
            description: "Tracing de prompts, tokens, latência e erros por execução em produção.",
          },
          {
            id: "cost-fallback",
            name: "FinOps de IA, Fallback & Limites",
            description: "Fallback automático entre provedores, cache de documentos e tetos mensais de gasto.",
          },
          {
            id: "ai-evals",
            name: "Evals & Testes de Agentes",
            description: "Conjuntos de avaliação para medir precisão de extração, aderência a ferramentas e regressões.",
          },
          {
            id: "parameterized-sql-ai",
            name: "SQL Parametrizado & Auditoria",
            description: "Consultas seguras a bancos relacionais com parâmetros validados e trilha auditável.",
          },
          {
            id: "sdd-ai",
            name: "Spec-Driven Development (SDD)",
            description: "Especificação formal de comportamento e critérios de aceite antes da implementação.",
          },
          {
            id: "responsible-ai",
            name: "Segurança & Governança de IA",
            description: "Proteção contra prompt injection, isolamento de segredos e conformidade operacional.",
          },
        ],
      },
      {
        id: "backend",
        title: "Backend, APIs e Bancos",
        summary: "Serviços assíncronos, modelagem relacional e vetorial, filas e integrações.",
        items: [
          {
            id: "python",
            name: "Python",
            description: "Linguagem principal para serviços backend, pipelines de IA, dados e automações.",
          },
          {
            id: "fastapi",
            name: "FastAPI",
            description: "APIs REST tipadas, assíncronas e documentadas com validação via Pydantic.",
          },
          {
            id: "nodejs",
            name: "Node.js",
            description: "Serviços backend, integrações em tempo real, bots e automações.",
          },
          {
            id: "express",
            name: "Express",
            description: "APIs REST, middlewares e serviços leves para sistemas corporativos.",
          },
          {
            id: "django",
            name: "Django",
            description: "Aplicações web estruturadas com ORM, autenticação e painel administrativo.",
          },
          {
            id: "sqlalchemy",
            name: "SQLAlchemy",
            description: "Modelagem ORM, migrações e consultas SQL seguras em Python.",
          },
          {
            id: "celery",
            name: "Celery & Filas Assíncronas",
            description: "Processamento em segundo plano para OCR, ingestão de dados e tarefas longas.",
          },
          {
            id: "graphql",
            name: "GraphQL",
            description: "APIs tipadas com consultas sob medida para frontends web.",
          },
          {
            id: "rest-apis",
            name: "APIs REST & Webhooks",
            description: "Design, versionamento, tratamento de erros e consumo de serviços externos.",
          },
          {
            id: "postgresql",
            name: "PostgreSQL",
            description: "Banco relacional principal, índices, integridade e consultas analíticas.",
          },
          {
            id: "pgvector",
            name: "pgvector",
            description: "Armazenamento e busca vetorial diretamente no PostgreSQL para pipelines RAG.",
          },
          {
            id: "redis",
            name: "Redis",
            description: "Cache de respostas, controle de estado de sessões e broker de filas.",
          },
          {
            id: "mysql",
            name: "MySQL",
            description: "Persistência relacional para aplicações web e sistemas legados.",
          },
          {
            id: "playwright-scraping",
            name: "Playwright & Web Scraping",
            description: "Automação de navegador, coleta de dados e validação end-to-end.",
          },
        ],
      },
      {
        id: "frontend",
        title: "Frontend e Mobile",
        summary: "Interfaces web responsivas, tipadas e aplicações móveis multiplataforma.",
        items: [
          {
            id: "typescript",
            name: "TypeScript",
            description: "Tipagem estática no frontend e backend para contratos claros e manutenção segura.",
          },
          {
            id: "javascript",
            name: "JavaScript",
            description: "Base sólida em ES6+, assincronismo e manipulação de DOM e APIs.",
          },
          {
            id: "react",
            name: "React",
            description: "Componentes reutilizáveis, hooks e gerenciamento de estado de interface.",
          },
          {
            id: "nextjs",
            name: "Next.js",
            description: "Aplicações web em produção com roteamento, SSR e otimização de entrega.",
          },
          {
            id: "angular",
            name: "Angular",
            description: "Sistemas corporativos estruturados com módulos, serviços e RxJS.",
          },
          {
            id: "tailwindcss",
            name: "Tailwind CSS",
            description: "Estilização consistente por utilitários com suporte a temas claro e escuro.",
          },
          {
            id: "html",
            name: "HTML5 & Semântica",
            description: "Marcação acessível, SEO técnico e estrutura de documentos.",
          },
          {
            id: "css",
            name: "CSS3",
            description: "Grid, Flexbox, responsividade e animações com foco em desempenho.",
          },
          {
            id: "flutter",
            name: "Flutter",
            description: "Desenvolvimento de aplicativos móveis para Android e iOS.",
          },
          {
            id: "dart",
            name: "Dart",
            description: "Linguagem base para construção de telas e regras em Flutter.",
          },
        ],
      },
      {
        id: "cloud",
        title: "Cloud, DevOps e Qualidade",
        summary: "Empacotamento, deploy em nuvem, automação de entregas e testes.",
        items: [
          {
            id: "docker",
            name: "Docker",
            description: "Containers reproduzíveis para desenvolvimento local e deploy em produção.",
          },
          {
            id: "gcp",
            name: "Google Cloud Platform",
            description: "Deploy e operação com Cloud Run, Cloud SQL, Cloud Tasks e Secret Manager.",
          },
          {
            id: "aws",
            name: "AWS",
            description: "Hospedagem de aplicações, armazenamento e serviços em nuvem.",
          },
          {
            id: "cloudflare",
            name: "Cloudflare",
            description: "DNS, roteamento, borda e integrações gerenciadas via servidores MCP.",
          },
          {
            id: "github-actions",
            name: "GitHub Actions (CI/CD)",
            description: "Pipelines automatizados de testes, build e deploy contínuo.",
          },
          {
            id: "kubernetes",
            name: "Kubernetes",
            description: "Orquestração de containers, escalonamento e deploy de serviços de IA.",
          },
          {
            id: "terraform",
            name: "Terraform",
            description: "Infraestrutura como código para provisionamento reproduzível em nuvem.",
          },
          {
            id: "linux",
            name: "Linux",
            description: "Administração de servidores, shell, systemd e diagnóstico de ambientes em produção.",
          },
          {
            id: "ubuntu",
            name: "Ubuntu",
            description: "Configuração, operação e deploy de serviços backend, containers e agentes em servidores Ubuntu.",
          },
          {
            id: "git",
            name: "Git",
            description: "Controle de versão, branches, revisão de histórico e fluxo colaborativo.",
          },
          {
            id: "github-gitlab",
            name: "GitHub & GitLab",
            description: "Pull requests, revisão de código, issues e automações de repositório.",
          },
          {
            id: "pytest",
            name: "Pytest & Testes Automatizados",
            description: "Testes unitários e de integração para regras de negócio e pipelines de IA.",
          },
        ],
      },
      {
        id: "data",
        title: "Dados e Visualização",
        summary: "Transformação de tabelas, modelagem analítica e painéis operacionais.",
        items: [
          {
            id: "pandas",
            name: "Pandas",
            description: "Limpeza, agregação, cruzamento e validação de conjuntos de dados.",
          },
          {
            id: "streamlit",
            name: "Streamlit",
            description: "Dashboards interativos conectados a APIs e bancos de dados.",
          },
          {
            id: "data-modeling",
            name: "Modelagem de Dados",
            description: "Estruturação de entidades relacionais, deduplicação e rastreabilidade.",
          },
          {
            id: "matplotlib",
            name: "Matplotlib",
            description: "Gráficos para análise exploratória e validação de séries.",
          },
          {
            id: "seaborn",
            name: "Seaborn",
            description: "Visualizações estatísticas para relatórios técnicos.",
          },
        ],
      },
      {
        id: "product",
        title: "Produto, Integrações e Processo",
        summary: "Design de interface, pagamentos, automações e fluxos de trabalho.",
        items: [
          {
            id: "figma",
            name: "Figma",
            description: "Protótipos navegáveis, fluxos de tela e especificação de interface.",
          },
          {
            id: "ux-ui",
            name: "Design UX/UI",
            description: "Hierarquia visual, responsividade, acessibilidade e clareza de uso.",
          },
          {
            id: "whatsapp-api",
            name: "WhatsApp API & Bots",
            description: "Assistentes conversacionais e fluxos operacionais conectados a APIs reais.",
          },
          {
            id: "mercadopago",
            name: "Mercado Pago",
            description: "Integração de pagamentos online, webhooks e assinaturas em produção.",
          },
          {
            id: "n8n",
            name: "n8n",
            description: "Orquestração visual de automações e webhooks entre serviços.",
          },
          {
            id: "hubspot",
            name: "HubSpot",
            description: "Integrações comerciais, qualificação de leads e sincronização de CRM.",
          },
          {
            id: "scrum",
            name: "Scrum & Gestão Ágil",
            description: "Organização de backlog, priorização e entregas iterativas.",
          },
        ],
      },
    ],
  },
  experience: {
    aria: "Linha do tempo de experiências profissionais",
    eyebrow: "Experiências",
    titleStart: "Experiências ",
    titleAccent: "profissionais",
    titleEnd: ".",
    description:
      "Atuação contínua construindo produtos com IA em produção, plataformas de dados, sistemas auditados e aplicações web full stack.",
    availabilityAria: "Disponibilidade profissional",
    timelineAria: "Trajetória profissional",
    current: "Atual",
    start: "Início",
    latest: "Recente",
    step: "Etapa",
    moontechLetterPt: "CARTA DE RECOMENDAÇÃO PT/BR",
    moontechLetterEn: "CARTA DE RECOMENDAÇÃO EM INGLÊS",
    moontechLetterPtTitle: "Baixar carta de recomendação em português (PDF)",
    moontechLetterEnTitle: "Baixar carta de recomendação em inglês (PDF)",
  },
  projects: {
    eyebrow: "Projetos",
    titleStart: "Projetos de ",
    titleAccent: "IA e full stack",
    titleEnd: " em produção",
    description:
      "Cases reais já entregues: agentes com LangChain, RAG e LLMs, sistemas web, análise de dados, e-commerce e automações em operação.",
    featuredCases: "Cases em destaque",
    featuredCasesDescription:
      "Cada capa abre uma página própria com detalhes do projeto.",
    carouselAria: "Carrossel horizontal de projetos",
    viewAll: "Ver todos os projetos",
    allProjects: "Todos os projetos",
    backToPortfolio: "Voltar para o portfólio",
    backToProjects: "Voltar para projetos",
    notFoundEyebrow: "Projeto não encontrado",
    notFoundTitle: "Esse projeto ainda não existe.",
    projectEyebrow: "Projeto",
    aboutProject: "Sobre o projeto",
    technicalHighlights: "Diferenciais técnicos",
    technologiesUsed: "Tecnologias utilizadas",
    forRecruiters: "Impacto e resolução de problema",
    openingLabel: "Resumo",
    ruleCriterion: "Critério",
    ruleImplemented: "Regra implementada no backend",
    viewProject: "Ver projeto",
    repository: "Repositório",
    underConstruction: "Conteúdo em construção",
    reservedSpaceTitle: "Espaço reservado para o case completo.",
    reservedSpaceText:
      "Aqui pode entrar problema, solução, imagens, resultado, links, aprendizados e qualquer material específico desse projeto.",
    openRepository: "Abrir repositório",
    placeholderCover:
      "Case em preparação para mostrar problema, solução, processo e resultado.",
    placeholderInside:
      "Página reservada para o case completo, com contexto, decisões técnicas e resultado final.",
    console: {
      windowTitle: "mateus@ai-engineer:~/projetos",
      listAria: "Lista de projetos",
      runPrefix: "run",
      hint: "// selecione um projeto para rodar a inferência",
      statusReady: "pronto",
      statusModel: "modelo: mateus-ai · temp: 0.7",
      statusLoaded: (count: number) => `${count} cases carregados`,
      openCase: "Abrir Case Completo",
      outputAria: "Detalhes do projeto selecionado",
      promptAria: "Prompt para filtrar projetos",
      promptPlaceholder: "Pergunte sobre um projeto… ex.: agentes de IA",
      promptSend: "Enviar prompt",
      promptEmpty: (query: string) => `nenhum case encontrado para "${query}"`,
      promptMatches: (count: number) =>
        count === 1 ? "1 case no contexto" : `${count} cases no contexto`,
      suggestionsLabel: "Sugestões de prompt",
      suggestions: [
        "agentes de IA",
        "RAG & LLMs",
        "automação",
        "Amazon FBA",
        "Keepa",
        "Amazon SP-API",
        "Python & dados",
        "Machine Learning",
        "Open Finance",
        "e-commerce",
        "React & PostgreSQL",
        "WhatsApp Bot",
        "Playwright",
        "Docker & APIs",
      ],
    },
  },
  gallery: {
    carouselRole: "carrossel",
    imagesAria: (title) => `Imagens do projeto ${title}`,
    videoAria: (title) => `Vídeo do projeto ${title}`,
    imageAlt: (title, index, total) => `${title} - imagem ${index} de ${total}`,
    previous: "Imagem anterior",
    next: "Próxima imagem",
    selectImage: "Selecionar imagem",
    goToImage: (index) => `Ir para imagem ${index}`,
    videoFallback: "Seu navegador não suporta reprodução de vídeo HTML5.",
  },
  education: {
    eyebrow: "Formação e idiomas",
    titleStart: "Base acadêmica e ",
    titleAccent: "especialização em IA",
    titleEnd: ".",
    description:
      "Graduação concluída em Ciência da Computação na UNIFEI e especialização em andamento em Engenharia de IA Aplicada na UNIPDS.",
    mainImageAlt: "Mateus Bonette na cerimônia de formatura da UNIFEI",
    ceremony: "Cerimônia de Colação de Grau",
    graduated: "Diplomado",
    classImageAlt: "Turma de formandos da UNIFEI",
    classYear: "Turma 2025",
    degreeShort: "Ciência da Computação",
    numbers: "Idiomas",
    yearsFormation: "anos de formação",
    linesWritten: "linhas escritas",
    location: "Itajubá, MG",
    diplomaTitle: "Ver Diploma - Bacharelado em Ciência da Computação · UNIFEI",
    viewDiploma: "Ver Diploma",
    postgradEyebrow: "Pós-graduação Lato Sensu",
    gradEyebrow: "Graduação",
    languagesLabel: "Idiomas",
    languagesSubtitle: "Comunicação profissional",
    statusCompleted: "Concluído",
  },
  contact: {
    eyebrow: "Contato",
    title: "Tem uma vaga ou projeto em mente?",
    paragraphs: [
      "Estou disponível para posições como AI Engineer, Applied AI Engineer, LLM Engineer, Python Backend Engineer e Full Stack Software Engineer.",
      "Aberto a oportunidades remotas, híbridas ou presenciais em qualquer lugar do Brasil e no exterior, além de projetos pontuais.",
    ],
    copyEmailAria: "Copiar e-mail",
    emailCopiedAria: "E-mail copiado",
    emailCopiedLabel: "Email Copiado",
    responseLabel: "Resposta",
    responseValue: "Em até 24 horas",
    locationLabel: "Localização e atuação",
    locationValue:
      "Remoto, híbrido ou presencial em qualquer lugar do Brasil e no exterior",
  },
  footer: {
    backToTop: "Voltar ao topo",
    top: "Topo",
    text: "AI Engineer & Software Engineer · São Paulo, Brasil.",
  },
  linksPage: {
    backToPortfolio: "Voltar ao portfólio",
    whatsappCta: {
      label: "Falar diretamente no WhatsApp",
      message: "Olá Mateus! Vi seu portfólio e gostaria de conversar sobre uma oportunidade ou projeto.",
      aria: "Abrir conversa no WhatsApp com Mateus Bonette",
    },
    links: [
      {
        label: "Portfólio",
        description: "Projetos, experiências profissionais e stack técnica",
        kind: "portfolio",
      },
      {
        label: "LinkedIn",
        description: "Trajetória profissional, formação e publicações",
        kind: "linkedin",
      },
      {
        label: "Currículo",
        description: "Download do currículo em PDF",
        kind: "resume",
      },
      {
        label: "GitHub",
        description: "Repositórios e projetos de código aberto",
        kind: "github",
      },
    ],
  },
  floatingWhatsApp: {
    aria: "Abrir conversa no WhatsApp",
  },
};

const UI_EN: PortfolioUiContent = {
  ...UI_PT,
  metadata: {
    title: "Mateus Bonette | AI Engineer and Software Engineer",
    description:
      "Mateus Bonette — Applied AI Engineer and Software Engineer in São Paulo. AI Engineering, Harness Engineering, LLMs, RAG, agents, MCP, Python, FastAPI, React, and PostgreSQL.",
    ogTitle: "Mateus Bonette | AI Engineer and Software Engineer",
    imageAlt: "Mateus Bonette — AI Engineer and Software Engineer",
  },
  language: {
    label: "Language",
    switchToPortuguese: "Switch to Portuguese",
    switchToEnglish: "Switch to English",
  },
  theme: {
    enableLight: "Enable light mode",
    enableDark: "Enable dark mode",
    lightTitle: "Light mode",
    darkTitle: "Dark mode",
  },
  common: {
    readMore: "Show more",
    readLess: "Show less",
    caseLabel: "Case",
    featuredProject: "Featured project",
    context: "Context",
    process: "Process",
    result: "Result",
    viewDetails: "View details",
    projectTechAria: (title) => `Technologies used in ${title}`,
    projectSummaryAria: (title) => `Case summary for ${title}`,
    accessProjectAria: (title) => `Open project ${title}`,
  },
  hero: {
    downloadResume: "Download resume",
    contact: "Contact me",
    availability: "Remote, hybrid or on-site anywhere in Brazil and internationally",
    scrollDown: "Scroll down",
    scrollDownAria: "Scroll down",
  },
  about: {
    eyebrow: "About me",
    titleStart: "AI Engineering, ",
    titleAccent: "Harness Engineering",
    titleEnd: " and production software.",
    graduationLabel: "Education",
    graduationCaption: "Computer Science · UNIFEI · 2025",
    graduationImageAlt: "Mateus Bonette at the UNIFEI graduation ceremony",
    pillars: [
      {
        title: "Production AI Engineering",
        text: "Systems built with LLMs, RAG, Agentic RAG, AI Agents, and Model Context Protocol (MCP) servers connected to APIs, PostgreSQL, and pgvector.",
      },
      {
        title: "Harness Engineering",
        text: "Tool contracts, deterministic rules, guardrails, Human-in-the-Loop (HITL) review, Langfuse tracing, and cost controls for verifiable outputs.",
      },
      {
        title: "End-to-end full stack",
        text: "From PostgreSQL schemas and REST/GraphQL APIs in Python, FastAPI, and Node.js to React, Next.js, Angular, and TypeScript frontends.",
      },
      {
        title: "Cloud and delivery",
        text: "Production workflows with Docker, Google Cloud (Cloud Run, Cloud SQL, Vertex AI), AWS, Cloudflare, automated tests, and GitHub Actions CI/CD.",
      },
      {
        title: "Product and ownership",
        text: "As co-founder at Junta Já, I handle architecture, AI pipelines, payments, and operations for a live SaaS with 100+ users.",
      },
      {
        title: "Clear communication",
        text: "Two years as a volunteer teacher at CAAI plus direct client work at byron.solutions and Moontech keep technical and business teams aligned.",
      },
    ],
    paragraphs: [
      "Mateus Bonette is an Applied AI Engineer and Software Engineer with a Bachelor's degree in Computer Science from the Federal University of Itajubá (UNIFEI), currently pursuing a postgraduate specialization in Applied AI Engineering at UNIPDS. Focusing on AI Engineering and Harness Engineering, he designs and ships production systems using Generative AI, LLMs, RAG, AI Agents, Tool Calling, and MCP servers integrated with Python, FastAPI, TypeScript, React, and PostgreSQL/pgvector. He co-founded Junta Já Brasil, a personal finance SaaS with 100+ users, where he built an OCR, Gemini, and Vertex AI pipeline processing over 1,000 statements at >90% accuracy, the Ari WhatsApp assistant, and MCP servers with ~80 tools. Previously at Moontech, he led a data platform cutting reports from 3–4 hours to ~1 minute and digitized an ISO 9001-audited system with a RAG agent and Langfuse.",
      "He is open to remote, hybrid, or on-site roles in Brazil and internationally as an AI Engineer, Applied AI Engineer, Generative AI Engineer, LLM Engineer, AI Agent Engineer, Python Backend Engineer, or Full Stack Software Engineer.",
    ],
  },
  value: {
    eyebrow: "How I work",
    titleStart: "Product-driven ",
    titleAccent: "AI & Harness Engineering",
    titleEnd: ".",
    intro:
      "Shipping AI in production takes more than prompt calls: it pairs AI Engineering with Harness Engineering for deterministic validation, cost observability, and operational reliability.",
    previousAria: "View previous card",
    nextAria: "View next card",
    points: [
      "AI Engineering",
      "Harness Engineering",
      "Full Stack Engineering",
      "Clear communication",
    ],
    cards: [
      {
        title: "Applied AI Engineering",
        text: "Production architectures with LLMs, RAG, pgvector embeddings, LangChain, LangGraph, and MCP servers wired to live APIs and databases.",
        tag: "AI Engineering",
      },
      {
        title: "Harness Engineering & HITL",
        text: "I separate LLM interpretation from code-enforced business logic using JSON schemas, guardrails, strict Tool Calling, and Human-in-the-Loop review.",
        tag: "Harness",
      },
      {
        title: "Observability & AI FinOps",
        text: "I track tokens, latency, error rates, document caching, model fallback, and monthly spend caps with Langfuse and custom telemetry.",
        tag: "Observability",
      },
      {
        title: "End-to-end software",
        text: "Typed APIs in Python/FastAPI and Node.js, React, Next.js, and Angular frontends, automated tests, and CI/CD on Docker, Google Cloud, and AWS.",
        tag: "Full Stack",
      },
    ],
    desktopSummary:
      "Across every system, AI Engineering delivers interpretation and synthesis while Harness Engineering enforces predictability, testing, auditability, and controlled cost.",
    mobileSummary:
      "I pair AI Engineering with Harness Engineering for predictable, auditable production AI.",
    readSummary: "Read summary",
    hideSummary: "Hide summary",
    mobileSummaryExpanded:
      "Across every system, AI Engineering delivers interpretation and synthesis while Harness Engineering enforces predictability, testing, and controlled cost.",
  },
  skills: {
    eyebrow: "Technical stack",
    titleStart: "AI Engineering, ",
    titleAccent: "Harness Engineering",
    titleEnd: " and full stack.",
    description:
      "Technical stack structured around production AI Engineering and Harness Engineering, backed by Python/Node.js backends, modern frontends, and cloud infrastructure.",
    filterLabel: "Filter by area",
    featuredAreasLabel: "Core specialties",
    otherAreasLabel: "Engineering, cloud & product",
    featuredBadge: "Core",
    allLabel: "All technologies",
    swipeLabel: "Swipe",
    areasLabel: "areas",
    skillsLabel: "skills",
    itemsLabel: "items",
    masteryLabel: "use",
    groups: [
      {
        id: "ai-engineering",
        title: "AI Engineering: Models, Agents & Coding",
        summary: "Frontier models, coding agents, multi-agent systems, model training, optimization, and production orchestration.",
        items: [
          {
            id: "applied-ai",
            name: "Applied AI Engineering",
            description: "Designing and shipping production AI systems tied to real product and operational workflows.",
          },
          {
            id: "llms",
            name: "Generative AI Engineering",
            description: "Engineering generative models for structured extraction, classification, and synthesis in production.",
          },
          {
            id: "anthropic",
            name: "Claude",
            description: "Integrating Claude models for technical analysis, software engineering, and complex reasoning.",
          },
          {
            id: "claude-code",
            name: "Claude Code",
            description: "Terminal-native agentic development using autonomous coding loops, hooks, skills, and MCP servers.",
          },
          {
            id: "openai",
            name: "GPT (OpenAI)",
            description: "GPT models, embeddings, and function calling across production workloads.",
          },
          {
            id: "codex",
            name: "Codex",
            description: "Automated software engineering, refactoring, and code review workflows with OpenAI Codex.",
          },
          {
            id: "gemini",
            name: "Gemini",
            description: "Multimodal document processing, code workflows, OCR, and structured extraction with Google Gemini.",
          },
          {
            id: "antigravity",
            name: "Google Antigravity",
            description: "Agentic engineering workflows, skill orchestration, and development automation with Antigravity.",
          },
          {
            id: "cursor",
            name: "Cursor",
            description: "AI-native development with project rules, editing agents, and codebase-aware context.",
          },
          {
            id: "grok",
            name: "Grok",
            description: "Working with Grok (xAI) models for technical analysis, synthesis, and cross-model evaluation.",
          },
          {
            id: "openrouter",
            name: "OpenRouter",
            description: "Unified multi-provider gateway for model routing, automatic fallback, and benchmarking.",
          },
          {
            id: "ollama",
            name: "Ollama",
            description: "Local execution of open-weight models for testing, prototyping, and private deployments.",
          },
          {
            id: "vertex-ai",
            name: "Vertex AI",
            description: "Managed model execution on Google Cloud with quota and security controls.",
          },
          {
            id: "huggingface",
            name: "Hugging Face",
            description: "Open models, tokenizers, and datasets for NLP, embeddings, and fine-tuning.",
          },
          {
            id: "ai-agents",
            name: "AI Agents & Multi-Agent",
            description: "Autonomous and cooperative agents with routing, memory, and task execution.",
          },
          {
            id: "browser-agents",
            name: "Browser Agents",
            description: "Autonomous web-browsing agents for structured extraction, task automation, and UI verification.",
          },
          {
            id: "langchain",
            name: "LangChain",
            description: "Ingestion, indexing, contextual retrieval, and tool-enabled pipelines.",
          },
          {
            id: "langgraph",
            name: "LangGraph",
            description: "Stateful graphs with explicit transitions for auditable multi-agent workflows.",
          },
          {
            id: "crewai-adk",
            name: "CrewAI & Agent ADK",
            description: "Role-based agent orchestration and coordinated multi-agent execution.",
          },
          {
            id: "finetuning-lora",
            name: "Model Training & Fine-Tuning",
            description: "Training and parameter-efficient domain adaptation (LoRA & PEFT) for specialized workloads.",
          },
          {
            id: "model-optimization",
            name: "Model Optimization",
            description: "Optimizing latency, throughput, inference cost, and output quality in production.",
          },
          {
            id: "model-routing",
            name: "Model Routing & Semantic Cache",
            description: "Dynamic model selection by task complexity and semantic caching to cut latency and cost.",
          },
        ],
      },
      {
        id: "rag-prompting",
        title: "RAG, Search, Prompting & Context",
        summary: "Hybrid and contextual retrieval, chunking, embeddings, OCR, prompt optimization, and token budgeting.",
        items: [
          {
            id: "rag",
            name: "Retrieval-Augmented Generation (RAG)",
            description: "Semantic retrieval, hybrid search, and Agentic RAG grounded in live domain data.",
          },
          {
            id: "contextual-retrieval",
            name: "Contextual Retrieval",
            description: "Enriching chunks with document context before indexing to improve retrieval precision.",
          },
          {
            id: "bm25",
            name: "BM25",
            description: "Lexical relevance ranking paired with dense vectors for high-precision hybrid search.",
          },
          {
            id: "reranking",
            name: "Re-ranking",
            description: "Semantic re-scoring of retrieved candidates to surface the strongest evidence for the LLM.",
          },
          {
            id: "text-chunking",
            name: "Text Chunking",
            description: "Semantic, structural, and overlap-aware chunking strategies for long documents.",
          },
          {
            id: "embeddings",
            name: "Embeddings",
            description: "Semantic vectorization of documents, queries, and metadata for similarity search.",
          },
          {
            id: "vector-databases",
            name: "Vector Databases",
            description: "Vector indexing, metadata filtering, and similarity search with pgvector and vector stores.",
          },
          {
            id: "multimodal-ocr",
            name: "Optical Character Recognition (OCR)",
            description: "Automated parsing of PDFs, bills, bank statements, and images into structured records.",
          },
          {
            id: "firecrawl",
            name: "Firecrawl",
            description: "Web crawling and clean Markdown extraction tailored for RAG pipelines and AI agents.",
          },
          {
            id: "prompt-engineering",
            name: "Prompt Engineering",
            description: "Versioned prompts with strict JSON Schema outputs and cross-run consistency.",
          },
          {
            id: "system-prompt-design",
            name: "System Prompt Design",
            description: "Clear role boundaries, tool-use policies, failure handling, and output contracts.",
          },
          {
            id: "prompt-optimization",
            name: "Prompt Optimization",
            description: "Eval-driven iteration to cut failure modes, hallucinations, and token overhead.",
          },
          {
            id: "textgrad",
            name: "TextGrad",
            description: "Automatic optimization of prompts and AI pipelines via structured textual feedback.",
          },
          {
            id: "token-management",
            name: "Tokenization & Token Management",
            description: "Tokenization analysis, token budgeting, and cost governance per request and session.",
          },
          {
            id: "context-window",
            name: "Context Window & Context Length",
            description: "Managing long context windows, history compaction, and mitigating context degradation.",
          },
        ],
      },
      {
        id: "harness-engineering",
        title: "Harness Engineering: Reliability & Control",
        summary: "Tool contracts, MCP, skills, hooks, guardrails, human oversight, evals, and cost governance.",
        items: [
          {
            id: "harness-arch",
            name: "Harness Engineering",
            description: "Context, tool, and behavior control architecture to prevent unverified responses.",
          },
          {
            id: "agent-harness",
            name: "Agent Harness Engineering",
            description: "Execution harnesses, sandboxing, verification, and recovery loops for autonomous agents.",
          },
          {
            id: "mcp",
            name: "MCP (Model Context Protocol)",
            description: "MCP servers wired to APIs, databases, Google Cloud, and Cloudflare.",
          },
          {
            id: "skills",
            name: "Skills",
            description: "Modular packaging of instructions, scripts, and reusable workflows for engineering agents.",
          },
          {
            id: "hooks",
            name: "Hooks",
            description: "Deterministic agent lifecycle hooks for validation, audit trails, and workflow enforcement.",
          },
          {
            id: "guardrails",
            name: "Guardrails",
            description: "Guard layers, JSON schemas, normalization, and policy checks before writes or replies.",
          },
          {
            id: "context-engineering",
            name: "Context Engineering",
            description: "Curated selection, compaction, and controlled injection of context and memory.",
          },
          {
            id: "hitl",
            name: "Human-in-the-Loop (HITL)",
            description: "Human approval and review gates for high-stakes actions with full decision traceability.",
          },
          {
            id: "hotl",
            name: "Human-on-the-Loop (HOTL)",
            description: "Continuous oversight of autonomous agents via telemetry, alerts, and exception handling.",
          },
          {
            id: "tool-calling",
            name: "Tool Calling & Contracts",
            description: "Typed tool execution with input/output validation before replying to users.",
          },
          {
            id: "deterministic-rules",
            name: "Deterministic Rules vs. LLM",
            description: "Clear boundary between natural-language parsing and code-enforced calculations.",
          },
          {
            id: "langfuse",
            name: "Langfuse & Observability",
            description: "Tracing prompts, tokens, latency, and per-run errors in production.",
          },
          {
            id: "cost-fallback",
            name: "AI FinOps, Fallback & Caps",
            description: "Automatic cross-provider fallback, document caching, and monthly spending caps.",
          },
          {
            id: "ai-evals",
            name: "Agent Evals & Testing",
            description: "Evaluation suites measuring extraction accuracy, tool adherence, and regressions.",
          },
          {
            id: "parameterized-sql-ai",
            name: "Parameterized SQL & Audits",
            description: "Safe relational database querying with validated parameters and audit trails.",
          },
          {
            id: "sdd-ai",
            name: "Spec-Driven Development (SDD)",
            description: "Formal behavior specification and acceptance criteria before implementation.",
          },
          {
            id: "responsible-ai",
            name: "AI Security & Governance",
            description: "Prompt-injection defenses, secret isolation, and operational compliance.",
          },
        ],
      },
      {
        id: "backend",
        title: "Backend, APIs & Databases",
        summary: "Async services, relational and vector modeling, task queues, and integrations.",
        items: [
          {
            id: "python",
            name: "Python",
            description: "Primary language for backend services, AI pipelines, data workflows, and automation.",
          },
          {
            id: "fastapi",
            name: "FastAPI",
            description: "Typed async REST APIs with automatic OpenAPI docs and Pydantic validation.",
          },
          {
            id: "nodejs",
            name: "Node.js",
            description: "Backend services, real-time integrations, bots, and automation scripts.",
          },
          {
            id: "express",
            name: "Express",
            description: "REST APIs, middleware pipelines, and lightweight business services.",
          },
          {
            id: "django",
            name: "Django",
            description: "Structured web applications with ORM, authentication, and admin tooling.",
          },
          {
            id: "sqlalchemy",
            name: "SQLAlchemy",
            description: "ORM modeling, migrations, and safe SQL querying in Python.",
          },
          {
            id: "celery",
            name: "Celery & Async Queues",
            description: "Background processing for OCR, data ingestion, and long-running jobs.",
          },
          {
            id: "graphql",
            name: "GraphQL",
            description: "Typed schemas and tailored queries for web applications.",
          },
          {
            id: "rest-apis",
            name: "REST APIs & Webhooks",
            description: "API design, versioning, error handling, and third-party integrations.",
          },
          {
            id: "postgresql",
            name: "PostgreSQL",
            description: "Primary relational store, indexing, integrity constraints, and analytics queries.",
          },
          {
            id: "pgvector",
            name: "pgvector",
            description: "Vector storage and similarity search inside PostgreSQL for RAG pipelines.",
          },
          {
            id: "redis",
            name: "Redis",
            description: "Response caching, session state, and task queue brokering.",
          },
          {
            id: "mysql",
            name: "MySQL",
            description: "Relational persistence for web platforms and internal systems.",
          },
          {
            id: "playwright-scraping",
            name: "Playwright & Web Scraping",
            description: "Browser automation, structured web extraction, and end-to-end verification.",
          },
        ],
      },
      {
        id: "frontend",
        title: "Frontend & Mobile",
        summary: "Responsive, type-safe web interfaces and cross-platform mobile applications.",
        items: [
          {
            id: "typescript",
            name: "TypeScript",
            description: "Static typing across frontend and backend for clear contracts and safer refactors.",
          },
          {
            id: "javascript",
            name: "JavaScript",
            description: "Solid foundation in modern JS, async control flow, and browser APIs.",
          },
          {
            id: "react",
            name: "React",
            description: "Reusable components, hooks, and predictable UI state management.",
          },
          {
            id: "nextjs",
            name: "Next.js",
            description: "Production web apps with routing, SSR, and optimized asset delivery.",
          },
          {
            id: "angular",
            name: "Angular",
            description: "Enterprise web applications with modular architecture, services, and RxJS.",
          },
          {
            id: "tailwindcss",
            name: "Tailwind CSS",
            description: "Consistent utility-first styling with light and dark theme support.",
          },
          {
            id: "html",
            name: "HTML5 & Semantics",
            description: "Accessible markup, technical SEO, and clean document hierarchy.",
          },
          {
            id: "css",
            name: "CSS3",
            description: "Grid, Flexbox, responsive layouts, and performance-minded motion.",
          },
          {
            id: "flutter",
            name: "Flutter",
            description: "Cross-platform mobile apps for Android and iOS.",
          },
          {
            id: "dart",
            name: "Dart",
            description: "Core language for building Flutter interfaces and client logic.",
          },
        ],
      },
      {
        id: "cloud",
        title: "Cloud, DevOps & Quality",
        summary: "Containerization, cloud deployments, delivery automation, and testing.",
        items: [
          {
            id: "docker",
            name: "Docker",
            description: "Reproducible containers for local development and production deployments.",
          },
          {
            id: "gcp",
            name: "Google Cloud Platform",
            description: "Production hosting and ops with Cloud Run, Cloud SQL, Cloud Tasks, and Secret Manager.",
          },
          {
            id: "aws",
            name: "AWS",
            description: "Cloud compute, storage, and application deployment.",
          },
          {
            id: "cloudflare",
            name: "Cloudflare",
            description: "DNS, edge routing, and managed integrations through MCP servers.",
          },
          {
            id: "github-actions",
            name: "GitHub Actions (CI/CD)",
            description: "Automated test suites, builds, and continuous deployment pipelines.",
          },
          {
            id: "kubernetes",
            name: "Kubernetes",
            description: "Container orchestration, scaling, and AI service deployments.",
          },
          {
            id: "terraform",
            name: "Terraform",
            description: "Infrastructure as code for reproducible cloud provisioning.",
          },
          {
            id: "linux",
            name: "Linux",
            description: "Server administration, shell scripting, systemd services, and production troubleshooting.",
          },
          {
            id: "ubuntu",
            name: "Ubuntu",
            description: "Configuring, hardening, and operating backend services, containers, and agents on Ubuntu servers.",
          },
          {
            id: "git",
            name: "Git",
            description: "Version control, branching workflows, and clean commit history.",
          },
          {
            id: "github-gitlab",
            name: "GitHub & GitLab",
            description: "Code reviews, pull requests, issue tracking, and repository automation.",
          },
          {
            id: "pytest",
            name: "Pytest & Automated Testing",
            description: "Unit and integration tests covering business rules and AI pipelines.",
          },
        ],
      },
      {
        id: "data",
        title: "Data & Visualization",
        summary: "Tabular transformations, analytical modeling, and operational dashboards.",
        items: [
          {
            id: "pandas",
            name: "Pandas",
            description: "Data cleaning, aggregation, joins, and dataset validation.",
          },
          {
            id: "streamlit",
            name: "Streamlit",
            description: "Interactive dashboards connected to live APIs and databases.",
          },
          {
            id: "data-modeling",
            name: "Data Modeling",
            description: "Relational entity design, deduplication, and audit traceability.",
          },
          {
            id: "matplotlib",
            name: "Matplotlib",
            description: "Charts for exploratory analysis and series validation.",
          },
          {
            id: "seaborn",
            name: "Seaborn",
            description: "Statistical visualizations for technical reporting.",
          },
        ],
      },
      {
        id: "product",
        title: "Product, Integrations & Process",
        summary: "Interface design, online payments, automations, and delivery workflows.",
        items: [
          {
            id: "figma",
            name: "Figma",
            description: "Interactive prototypes, screen flows, and interface specs.",
          },
          {
            id: "ux-ui",
            name: "UX/UI Design",
            description: "Visual hierarchy, responsiveness, accessibility, and clear flows.",
          },
          {
            id: "whatsapp-api",
            name: "WhatsApp API & Bots",
            description: "Conversational assistants and workflows wired to live system APIs.",
          },
          {
            id: "mercadopago",
            name: "Mercado Pago",
            description: "Online checkout, webhooks, and subscription billing in production.",
          },
          {
            id: "n8n",
            name: "n8n",
            description: "Visual workflow orchestration and webhooks across services.",
          },
          {
            id: "hubspot",
            name: "HubSpot",
            description: "CRM integrations, lead qualification, and commercial sync.",
          },
          {
            id: "scrum",
            name: "Scrum & Agile Delivery",
            description: "Backlog organization, prioritization, and iterative releases.",
          },
        ],
      },
    ],
  },
  experience: {
    aria: "Professional experience timeline",
    eyebrow: "Experience",
    titleStart: "Professional ",
    titleAccent: "experience",
    titleEnd: ".",
    description:
      "Track record building production AI products, data platforms, audited quality systems, and full stack web applications.",
    availabilityAria: "Professional availability",
    timelineAria: "Professional journey",
    current: "Current",
    start: "Start",
    latest: "Recent",
    step: "Role",
    moontechLetterPt: "RECOMMENDATION LETTER PT-BR",
    moontechLetterEn: "RECOMMENDATION LETTER IN ENGLISH",
    moontechLetterPtTitle: "Download recommendation letter in Portuguese (PDF)",
    moontechLetterEnTitle: "Download recommendation letter in English (PDF)",
  },
  projects: {
    eyebrow: "Projects",
    titleStart: "Production ",
    titleAccent: "AI & Full Stack",
    titleEnd: " projects",
    description:
      "Shipped case studies across LangChain agents, RAG, and LLMs, plus web systems, data dashboards, e-commerce, and production automations.",
    featuredCases: "Featured cases",
    featuredCasesDescription:
      "Each cover opens its own page with project details.",
    carouselAria: "Horizontal projects carousel",
    viewAll: "View all projects",
    allProjects: "All projects",
    backToPortfolio: "Back to portfolio",
    backToProjects: "Back to projects",
    notFoundEyebrow: "Project not found",
    notFoundTitle: "This project does not exist yet.",
    projectEyebrow: "Project",
    aboutProject: "About the project",
    technicalHighlights: "Technical highlights",
    technologiesUsed: "Technologies used",
    forRecruiters: "Impact & Value Delivered",
    openingLabel: "Overview",
    ruleCriterion: "Criterion",
    ruleImplemented: "Rule implemented in the backend",
    viewProject: "View project",
    repository: "Repository",
    underConstruction: "Content under construction",
    reservedSpaceTitle: "Reserved space for the full case.",
    reservedSpaceText:
      "This area can include problem, solution, images, results, links, lessons learned and any specific material for this project.",
    openRepository: "Open repository",
    placeholderCover:
      "Case being prepared to show problem, solution, process and result.",
    placeholderInside:
      "Page reserved for the full case, with context, technical decisions and final result.",
    console: {
      windowTitle: "mateus@ai-engineer:~/projects",
      listAria: "Project list",
      runPrefix: "run",
      hint: "// select a project to run inference",
      statusReady: "ready",
      statusModel: "model: mateus-ai · temp: 0.7",
      statusLoaded: (count: number) => `${count} cases loaded`,
      openCase: "Open full case",
      outputAria: "Selected project details",
      promptAria: "Prompt to filter projects",
      promptPlaceholder: "Ask about a project… e.g.: AI agents",
      promptSend: "Send prompt",
      promptEmpty: (query: string) => `no case found for "${query}"`,
      promptMatches: (count: number) =>
        count === 1 ? "1 case in context" : `${count} cases in context`,
      suggestionsLabel: "Prompt suggestions",
      suggestions: [
        "AI agents",
        "RAG & LLMs",
        "automation",
        "Amazon FBA",
        "Keepa",
        "Amazon SP-API",
        "Python & data",
        "Machine Learning",
        "Open Finance",
        "e-commerce",
        "React & PostgreSQL",
        "WhatsApp Bot",
        "Playwright",
        "Docker & APIs",
      ],
    },
  },
  gallery: {
    carouselRole: "carousel",
    imagesAria: (title) => `Images from project ${title}`,
    videoAria: (title) => `Project video for ${title}`,
    imageAlt: (title, index, total) => `${title} - image ${index} of ${total}`,
    previous: "Previous image",
    next: "Next image",
    selectImage: "Select image",
    goToImage: (index) => `Go to image ${index}`,
    videoFallback: "Your browser does not support HTML5 video playback.",
  },
  education: {
    eyebrow: "Education & languages",
    titleStart: "Computer Science and ",
    titleAccent: "Applied AI",
    titleEnd: ".",
    description:
      "Bachelor's degree in Computer Science completed at UNIFEI and ongoing postgraduate specialization in Applied AI Engineering at UNIPDS.",
    mainImageAlt: "Mateus Bonette at the UNIFEI graduation ceremony",
    ceremony: "Graduation Ceremony",
    graduated: "Graduated",
    classImageAlt: "UNIFEI graduating class",
    classYear: "Class of 2025",
    degreeShort: "Computer Science",
    numbers: "Languages",
    yearsFormation: "years of education",
    linesWritten: "lines written",
    location: "Itajubá, MG",
    diplomaTitle: "View Diploma - Bachelor of Computer Science · UNIFEI",
    viewDiploma: "View Diploma",
    postgradEyebrow: "Postgraduate Specialization",
    gradEyebrow: "Bachelor's Degree",
    languagesLabel: "Languages",
    languagesSubtitle: "Working proficiency",
    statusCompleted: "Completed",
  },
  contact: {
    eyebrow: "Contact",
    title: "Have a role or project in mind?",
    paragraphs: [
      "Open to AI Engineer, Applied AI Engineer, LLM Engineer, Python Backend Engineer, and Full Stack Software Engineer roles.",
      "Available for remote, hybrid, or on-site roles anywhere in Brazil and internationally, as well as select consulting work.",
    ],
    copyEmailAria: "Copy email",
    emailCopiedAria: "Email copied",
    emailCopiedLabel: "Email Copied",
    responseLabel: "Response time",
    responseValue: "Within 24 hours",
    locationLabel: "Location & availability",
    locationValue: "Remote, hybrid or on-site anywhere in Brazil and internationally",
  },
  footer: {
    backToTop: "Back to top",
    top: "Top",
    text: "AI Engineer & Software Engineer · São Paulo, Brazil.",
  },
  linksPage: {
    backToPortfolio: "Back to portfolio",
    whatsappCta: {
      label: "Message me on WhatsApp",
      message: "Hi Mateus! I saw your portfolio and would like to talk about a role or project.",
      aria: "Open WhatsApp conversation with Mateus Bonette",
    },
    links: [
      {
        label: "Portfolio",
        description: "Projects, experience, and technical stack",
        kind: "portfolio",
      },
      {
        label: "LinkedIn",
        description: "Work history, education, and profile",
        kind: "linkedin",
      },
      {
        label: "Resume",
        description: "Download CV in PDF",
        kind: "resume",
      },
      {
        label: "GitHub",
        description: "Repositories and public code",
        kind: "github",
      },
    ],
  },
  floatingWhatsApp: {
    aria: "Open WhatsApp conversation",
  },
};

const CONTENT_BY_LOCALE: Record<Locale, PortfolioContent> = {
  "pt-BR": {
    profile: PROFILE_PT,
    skills: SKILLS_PT,
    projects: ORDERED_PROJECTS_PT,
    experiences: LINKEDIN_EXPERIENCES_PT,
    education: LINKEDIN_EDUCATION_PT,
    navLinks: NAV_LINKS_PT,
    ui: UI_PT,
  },
  en: {
    profile: PROFILE_EN,
    skills: SKILLS_PT,
    projects: PROJECTS_EN,
    experiences: LINKEDIN_EXPERIENCES_EN,
    education: LINKEDIN_EDUCATION_EN,
    navLinks: NAV_LINKS_EN,
    ui: UI_EN,
  },
};

export function getPortfolioContent(
  locale = getCurrentLocale(),
): PortfolioContent {
  return CONTENT_BY_LOCALE[locale];
}

const ACTIVE_CONTENT = getPortfolioContent();

export const PROFILE = ACTIVE_CONTENT.profile;
export const SKILLS = ACTIVE_CONTENT.skills;
export const PROJECTS = ACTIVE_CONTENT.projects;
export const EXPERIENCES = ACTIVE_CONTENT.experiences;
export const EDUCATION = ACTIVE_CONTENT.education;
export const NAV_LINKS = ACTIVE_CONTENT.navLinks;
export const UI = ACTIVE_CONTENT.ui;
