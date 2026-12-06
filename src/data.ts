export type ProjectCategory =
  | "Dados & ETL"
  | "BI & Analytics"
  | "Automação"
  | "Web & Sistemas"
  | "Estudos";

export type Project = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  categories: ProjectCategory[];
  stack: string[];
  language: string;
  year: string;
  repo: string;
  featured?: boolean;
  visual:
    | "radar"
    | "table"
    | "trend"
    | "boxes"
    | "kanban"
    | "check"
    | "py"
    | "browser";
  details: {
    context: string;
    approach: string;
    deliverables: string[];
    demonstrates: string[];
  };
};

export const PROFILE = {
  name: "Diego Boaz",
  role: "Engenheiro de Software & Dados",
  shortRole: "Engenheiro de Software · Dados & BI",
  location: "São Paulo, SP",
  email: "diegoboaz@gmail.com",
  phone: "(11) 92730-3462",
  phoneHref: "5511927303462",
  github: "https://github.com/diegoboaz",
  linkedin: "https://www.linkedin.com/in/diegoboaz",
  portfolio: "https://portfolio-diegoboaz.vercel.app",
  avatar: "/images/diego-avatar.jpg",
  availability: "Aberto a oportunidades em Dados, BI e Engenharia de Dados",
  notice: "Disponível para novos desafios",
};

export const STATS = [
  { value: "5+", label: "anos de experiência" },
  { value: "132", label: "unidades implantadas" },
  { value: "30%", label: "redução de downtime" },
  { value: "100%", label: "rotinas manuais automatizadas" },
];

export const TOOLS = [
  "Python",
  "SQL",
  "Power BI",
  "Pandas",
  "ETL",
  "PostgreSQL",
  "Docker",
  "MySQL",
  "Git",
  "Linux",
  "DAX",
  "APIs",
  "Bash",
  "CI/CD",
];

export const PROJECTS: Project[] = [
  {
    id: "aerofly",
    name: "AeroFly",
    tagline: "Radar operacional de voos no Brasil",
    description:
      "Painel em tempo real para acompanhar voos concluídos, atrasos e cancelamentos no Brasil, com KPIs operacionais, desempenho por companhia e exportação de dados. Um pipeline em Python automatiza a coleta e o tratamento que alimentam a aplicação.",
    categories: ["Dados & ETL", "BI & Analytics"],
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "PostgreSQL",
      "Drizzle ORM",
      "Python",
      "Recharts",
    ],
    language: "TypeScript",
    year: "2026",
    repo: "https://github.com/diegoboaz/Aerofly",
    featured: true,
    visual: "radar",
    details: {
      context:
        "Acompanhar a malha aérea brasileira exige consolidar dados de voo, status e companhias em uma leitura só, sem perder a noção de contexto operacional. O AeroFly nasceu como um radar de operação para transformar essa dispersão em acompanhamento contínuo.",
      approach:
        "Construí a aplicação full stack com Next.js e PostgreSQL, apoiada por um pipeline ETL em Python que cuida da coleta e do tratamento dos dados. A interface organiza KPIs, distribuição por status, fluxo horário em BRT e um mapa vivo da malha aérea nacional.",
      deliverables: [
        "Mapa da malha aérea com rotas por companhia e aeroportos ativos",
        "KPIs de voos do dia, pontualidade, atrasos, cancelamentos e meta operacional",
        "Desempenho por companhia com sinalização de atenção",
        "Tabela de voos com busca, filtros por status/companhia e paginação",
        "Feed de eventos e exportação CSV da programação do dia",
        "Pipeline ETL em Python integrado ao produto",
      ],
      demonstrates: [
        "ETL de ponta a ponta",
        "Modelagem de dados relacional",
        "Visualização de indicadores",
        "Produto orientado a dados",
      ],
    },
  },
  {
    id: "conversor-csv",
    name: "Conversor para CSV",
    tagline: "Preparação de dados sem trabalho manual",
    description:
      "Utilitário web para transformar e padronizar arquivos em CSV, simplificando a preparação de bases para análise, importação e integração entre sistemas.",
    categories: ["Dados & ETL", "Automação"],
    stack: ["TypeScript", "React", "Conversão de dados"],
    language: "TypeScript",
    year: "2026",
    repo: "https://github.com/diegoboaz/Conversor-para-CSV",
    visual: "table",
    details: {
      context:
        "Bases que chegam em formatos diferentes consomem tempo de tratamento antes de qualquer análise. Este projeto explora a conversão de arquivos para um formato comum, o CSV.",
      approach:
        "Aplicação front-end em TypeScript para receber arquivos e devolver dados tabulares padronizados, reduzindo etapas manuais na preparação de uma base.",
      deliverables: [
        "Leitura de arquivos e conversão para CSV",
        "Padronização de dados para reutilização",
        "Interface simples focada na tarefa",
      ],
      demonstrates: [
        "Tratamento de dados",
        "Automação de rotina",
        "Cuidado com qualidade de dados",
      ],
    },
  },
  {
    id: "precosabio",
    name: "Preço Sábio",
    tagline: "Informação de preço para decidir melhor",
    description:
      "Aplicação web de acompanhamento de preços construída em Next.js, pensada para organizar valores de compra e transformar variações de mercado em comparação.",
    categories: ["Web & Sistemas", "Dados & ETL"],
    stack: ["Next.js", "React", "TypeScript"],
    language: "TypeScript",
    year: "2024",
    repo: "https://github.com/diegoboaz/precosabio",
    visual: "trend",
    details: {
      context:
        "Preço muda e a informação nem sempre chega organizada a quem precisa decidir a compra. O Preço Sábio parte dessa necessidade de consulta e comparação.",
      approach:
        "Desenvolvimento de uma aplicação web em Next.js para estruturar a consulta de valores, com foco em navegação simples e leitura rápida dos dados.",
      deliverables: [
        "Interface de consulta de preços",
        "Estrutura web em Next.js e TypeScript",
        "Base para evolução de comparações e histórico",
      ],
      demonstrates: [
        "Desenvolvimento web",
        "Produto de dados",
        "Organização da informação",
      ],
    },
  },
  {
    id: "sistema-validade",
    name: "Sistema de Validade",
    tagline: "Controle operacional de validade e quantidade",
    description:
      "Sistema para acompanhar a validade e a quantidade de itens, apoiando a rotina operacional com informação organizada e um processo mais rápido de conferência.",
    categories: ["Automação", "Web & Sistemas"],
    stack: ["PHP", "Lógica de negócio", "Controle de estoque"],
    language: "PHP",
    year: "2026",
    repo: "https://github.com/diegoboaz/SistemaValidade",
    visual: "boxes",
    details: {
      context:
        "O controle de validade feito em planilhas ou de memória abre espaço para perdas e retrabalho. O projeto organiza itens, quantidades e datas em um fluxo digital.",
      approach:
        "Aplicação em PHP com regras de negócio voltadas ao controle de validade, apoio à conferência e visão dos itens que exigem atenção.",
      deliverables: [
        "Cadastro e acompanhamento de itens e quantidades",
        "Controle de datas de validade",
        "Rotina operacional mais rastreável",
      ],
      demonstrates: [
        "Dados aplicados à operação",
        "Desenvolvimento de sistema",
        "Visão de processo",
      ],
    },
  },
  {
    id: "taskop",
    name: "TaskOP",
    tagline: "Desafio técnico full stack",
    description:
      "Desafio de desenvolvimento com Next.js explorando rotas, componentes e a construção de uma entrega funcional do front-end à API.",
    categories: ["Web & Sistemas"],
    stack: ["Next.js", "React", "TypeScript", "API Routes"],
    language: "TypeScript",
    year: "2023",
    repo: "https://github.com/diegoboaz/TaskOP-desafio",
    visual: "kanban",
    details: {
      context:
        "Um desafio técnico para colocar em prática decisões de arquitetura, organização de código e entrega de uma aplicação web completa.",
      approach:
        "Estruturação de páginas e rotas em Next.js, com componentes reutilizáveis e atenção à experiência de uso e à clareza do código.",
      deliverables: [
        "Aplicação web funcional",
        "Estrutura de rotas e API",
        "Interface componentizada",
      ],
      demonstrates: [
        "Organização de código",
        "Full stack",
        "Entrega técnica",
      ],
    },
  },
  {
    id: "portfolio-diego",
    name: "Portfólio Diego",
    tagline: "Presença profissional na web",
    description:
      "Portfólio pessoal em TypeScript e Next.js para apresentar experiência, projetos e trajetória profissional de forma objetiva para recrutadores.",
    categories: ["Web & Sistemas"],
    stack: ["TypeScript", "Next.js", "React"],
    language: "TypeScript",
    year: "2026",
    repo: "https://github.com/diegoboaz/Portfolio_Diego",
    visual: "browser",
    details: {
      context:
        "Reunir trajetória, projetos e competências em um só lugar, com uma leitura rápida e profissional.",
      approach:
        "Construção de um site pessoal com Next.js, organizando conteúdo e navegação para valorizar a experiência na área de dados e tecnologia.",
      deliverables: [
        "Página profissional responsiva",
        "Apresentação de projetos e experiência",
        "Base reutilizável para evolução de conteúdo",
      ],
      demonstrates: [
        "Comunicação técnica",
        "Desenvolvimento front-end",
        "Cuidado com apresentação",
      ],
    },
  },
  {
    id: "checklist",
    name: "Checklist",
    tagline: "Lista de tarefas em JavaScript",
    description:
      "Aplicação de lista de tarefas feita em JavaScript puro, com manipulação de DOM e estado no navegador para organizar o dia a dia.",
    categories: ["Web & Sistemas"],
    stack: ["JavaScript", "HTML", "CSS"],
    language: "JavaScript",
    year: "2024",
    repo: "https://github.com/diegoboaz/checklist",
    visual: "check",
    details: {
      context:
        "Um exercício de fundamentos: construir uma lista de tarefas funcional sem depender de frameworks.",
      approach:
        "Manipulação direta do DOM, eventos e estado local para adicionar, concluir e remover tarefas.",
      deliverables: [
        "Interface de tarefas",
        "Persistência no navegador",
        "JavaScript sem framework",
      ],
      demonstrates: [
        "Fundamentos de front-end",
        "Atenção ao detalhe",
        "Organização",
      ],
    },
  },
  {
    id: "game-py",
    name: "Game.py",
    tagline: "Lógica de programação em Python",
    description:
      "Jogo de adivinhação em Python criado para exercitar lógica, condicionais, laços e interação com o usuário.",
    categories: ["Estudos"],
    stack: ["Python", "Lógica de programação"],
    language: "Python",
    year: "2024",
    repo: "https://github.com/diegoboaz/game_py",
    visual: "py",
    details: {
      context:
        "Práticas de lógica de programação com Python, aplicando conceitos fundamentais em um projeto pequeno e divertido.",
      approach:
        "Uso de estruturas condicionais, laços e geração de números aleatórios para criar um jogo de adivinhação por terminal.",
      deliverables: [
        "Jogo funcional em Python",
        "Interação via terminal",
        "Exercício de lógica aplicada",
      ],
      demonstrates: [
        "Python",
        "Raciocínio lógico",
        "Aprendizado contínuo",
      ],
    },
  },
];

export const EXPERTISE = [
  {
    number: "01",
    icon: "workflow",
    title: "Engenharia de Dados",
    description:
      "Construo o caminho entre o dado bruto e a decisão: extração, tratamento, modelagem e cargas confiáveis para quem depende da informação.",
    tags: ["Python", "Pandas", "ETL", "SQL", "APIs", "Qualidade de dados"],
  },
  {
    number: "02",
    icon: "chart",
    title: "BI & Análise",
    description:
      "Transformo indicadores dispersos em painéis claros, com modelagem dimensional, KPIs bem definidos e contexto para agir.",
    tags: ["Power BI", "DAX", "Power Query", "Modelagem", "KPIs", "Storytelling"],
  },
  {
    number: "03",
    icon: "server",
    title: "Automação & Infra",
    description:
      "Automatizo o repetitivo e mantenho ambientes críticos de pé, unindo scripts, containers, monitoramento e sustentação.",
    tags: ["Bash", "Docker", "Linux", "CI/CD", "Windows Server", "Zabbix"],
  },
];

export const SKILL_GROUPS = [
  {
    id: "dados",
    label: "Dados & BI",
    note: "Do tratamento à leitura de negócio.",
    skills: [
      "Python (Pandas, NumPy)",
      "SQL avançado",
      "Power BI (DAX, Power Query)",
      "Modelagem dimensional",
      "ETL & pipelines",
      "Integração de APIs",
      "Dashboards & KPIs",
      "Qualidade de dados",
    ],
  },
  {
    id: "bancos",
    label: "Bancos de dados",
    note: "Estrutura pensada para crescer.",
    skills: [
      "PostgreSQL",
      "MySQL",
      "MariaDB",
      "SQL Server",
      "Modelagem relacional",
      "Consultas e otimização",
    ],
  },
  {
    id: "infra",
    label: "Infra & DevOps",
    note: "Ambientes estáveis, rotinas automatizadas.",
    skills: [
      "Docker",
      "Linux",
      "Bash Script",
      "Windows Server",
      "Active Directory",
      "Git & GitLab",
      "CI/CD",
      "Zabbix",
      "ITIL & SLA",
    ],
  },
  {
    id: "dev",
    label: "Desenvolvimento",
    note: "Software que entrega o dado ao usuário.",
    skills: ["PHP", "Laravel", "Vue.js", "ASP.NET", "C#", "TypeScript", "React"],
  },
  {
    id: "metodos",
    label: "Métodos",
    note: "Como o trabalho acontece.",
    skills: [
      "Scrum & ágil",
      "Análise de causa raiz (RCA)",
      "Documentação técnica",
      "Treinamento de usuários",
      "Comunicação com stakeholders",
      "Gestão de projetos",
    ],
  },
];

export const EXPERIENCE = [
  {
    company: "Assaí Atacadista",
    role: "Consultor Técnico — Dados e Infraestrutura Operacional",
    period: "out/2025 — jun/2026",
    location: "São Paulo, SP",
    summary:
      "Dados, indicadores e estabilidade para uma operação de varejo em escala.",
    bullets: [
      "Reduzi em 30% o downtime sistêmico com análise de causa raiz (RCA) e planos preventivos de mitigação de riscos.",
      "Extraí, cruzei e tratei grandes volumes de dados (ETL), garantindo integridade, segurança e disponibilidade da informação.",
      "Construí e evoluí dashboards gerenciais de KPIs em Power BI, apoiando decisões da gerência em tempo real.",
      "Implementei monitoramento avançado e resolução ágil de incidentes em infraestrutura crítica de varejo.",
    ],
    tags: ["ETL", "Power BI", "RCA", "Monitoramento"],
  },
  {
    company: "SEMED — Pinheiro",
    role: "Supervisor de Tecnologia | Líder Técnico de Projetos",
    period: "jan/2025 — out/2025",
    location: "Maranhão, Brasil",
    summary: "Liderança de uma transformação digital de ponta a ponta.",
    bullets: [
      "Liderei o projeto de transformação digital completo: requisitos, arquitetura, testes, Go-Live e sustentação.",
      "Implantei um sistema digital em 132 unidades territoriais.",
      "Apliquei Scrum como ponto focal técnico entre Secretaria, fornecedores e infraestrutura.",
      "Elaborei documentação técnica e conduzi treinamentos, alcançando 100% de adesão operacional.",
    ],
    tags: ["Gestão de projetos", "Scrum", "Implantação", "Dados"],
  },
  {
    company: "J&T Express",
    role: "Assistente de Infraestrutura | Automação e Servidores",
    period: "jun/2024 — dez/2024",
    location: "Brasil",
    summary: "Automação que devolveu tempo e ritmo à operação logística.",
    bullets: [
      "Modernizei a esteira operacional logística (+2.000 pacotes/dia) com pipelines em Python e Bash, eliminando 100% dos processos manuais repetitivos.",
      "Administrei Windows Server e Active Directory (GPOs e políticas de usuários), reforçando segurança e conformidade.",
    ],
    tags: ["Python", "Bash", "Windows Server", "Active Directory"],
  },
  {
    company: "SEMED — Alto Alegre do Pindaré",
    role: "Coordenador Educacional | Ponto Focal Técnico",
    period: "out/2021 — jan/2024",
    location: "Maranhão, Brasil",
    summary: "Interface entre tecnologia, operação e pessoas.",
    bullets: [
      "Gerenciei a implantação de sistemas educacionais com 100% de adesão operacional nas unidades.",
      "Atuei como elo entre a Secretaria de Educação e fornecedores de TI, integrando infraestrutura e soluções.",
    ],
    tags: ["Implantação", "Infraestrutura", "Treinamento"],
  },
  {
    company: "Governo do Maranhão",
    role: "Estagiário de Desenvolvimento | Engenharia de Software",
    period: "jun/2023 — dez/2023",
    location: "Maranhão, Brasil",
    summary: "Versionamento, integração e uma entrega mais previsível.",
    bullets: [
      "Reduzi em 15% o lead time de novas funcionalidades ao estruturar fluxos de versionamento com Git.",
      "Desenvolvi soluções escaláveis de integração de sistemas, com automação para DevOps e CI/CD.",
    ],
    tags: ["Git", "CI/CD", "Integração"],
  },
  {
    company: "Bem Brasil Multisserviços",
    role: "Desenvolvedor de Software | Full Stack e Banco de Dados",
    period: "out/2021 — fev/2023",
    location: "Maranhão, Brasil",
    summary: "Um ERP logístico do zero até a produção.",
    bullets: [
      "Projetei e desenvolvi um ERP logístico completo (PHP + MariaDB), com modelagem relacional focada em escalabilidade.",
      "Sustentei o sistema em produção por mais de um ano, com foco em eficiência operacional.",
    ],
    tags: ["PHP", "MariaDB", "ERP"],
  },
  {
    company: "Invisa Instituto Vida e Saúde",
    role: "Analista de TI (N1/N2) | Service Desk",
    period: "jan/2021 — out/2021",
    location: "Maranhão, Brasil",
    summary: "Processo de suporte mais rápido e mensurável.",
    bullets: [
      "Reduzi em 30% o tempo de resolução de tickets (SLA) otimizando o fluxo de suporte técnico.",
      "Implementei triagem automatizada e treinei a equipe em ferramentas de gestão de incidentes.",
    ],
    tags: ["SLA", "ITIL", "Automação"],
  },
];

export const CERTIFICATIONS = [
  {
    title: "Microsoft Power BI para Business Intelligence e Data Science",
    issuer: "Certificação",
    date: "nov/2024",
    status: "Concluído",
  },
  {
    title: "Power BI Completo Avançado",
    issuer: "Certificação",
    date: "ago/2024",
    status: "Concluído",
  },
  {
    title: "Docker e Containerização",
    issuer: "Certificação",
    date: "fev/2024",
    status: "Concluído",
  },
  {
    title: "Desenvolvimento Web Avançado — PHP, Laravel e Vue.js",
    issuer: "Certificação",
    date: "out/2023",
    status: "Concluído",
  },
  {
    title: "Microsoft Azure Fundamentals (AZ-900)",
    issuer: "Microsoft",
    date: "Em andamento",
    status: "Em andamento",
  },
  {
    title: "Data Analyst Associate (PL-300)",
    issuer: "Microsoft",
    date: "Em andamento",
    status: "Em andamento",
  },
  {
    title: "Infraestrutura como Código — Kubernetes e Terraform",
    issuer: "Estudos",
    date: "Em andamento",
    status: "Em andamento",
  },
];

export const FILTERS = [
  "Todos",
  "Dados & ETL",
  "BI & Analytics",
  "Automação",
  "Web & Sistemas",
  "Estudos",
] as const;
