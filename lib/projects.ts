export type ProjectImage = {
  src: string
  caption: string
}

export type Project = {
  slug: string
  title: string
  type: string
  status?: string
  description: string
  highlights?: string[]
  stack: string[]
  images?: ProjectImage[]
  featured: boolean
}

const shots = (slug: string, items: [string, string][]): ProjectImage[] =>
  items.map(([file, caption]) => ({ src: `/projects/${slug}/${file}.webp`, caption }))

export const projects: Project[] = [
  {
    slug: "wezystore",
    title: "WezyStore",
    type: "ERP e PDV",
    status: "Em produção",
    description:
      "ERP e ponto de venda para assistência técnica e loja de varejo. Cobre o ciclo completo do balcão: produtos com grade, venda, ordens de serviço, estoque, contas a receber, livro caixa e relatórios de margem. Em operação numa loja real em Santa Cruz do Capibaribe-PE.",
    highlights: [
      "Fechamento de venda atômico: estoque, recebíveis e caixa numa única transação com lock pessimista",
      "Grade cor × tamanho com SKU, código de barras e estoque por variante",
      "Custo congelado no item vendido e histórico de custo para margem real, já descontada a comissão",
      "Quatro papéis de acesso (admin, gerente, caixa, vendedor) lidos do banco a cada requisição",
    ],
    stack: ["React 19", "TypeScript", "Material UI", "Vite", "Node.js", "Express", "TypeORM", "PostgreSQL", "Docker"],
    images: shots("wezystore", [
      ["01-dashboard", "Dashboard com faturamento, ticket médio, estoque baixo e ordens de serviço"],
      ["10-nova-venda", "Nova venda no balcão"],
      ["02-vendas-lista", "Listagem de vendas"],
      ["03-produtos-lista", "Catálogo de produtos"],
      ["04-produto-ficha", "Ficha do produto com grade de cores e tamanhos"],
      ["05-estoque", "Controle de estoque por variante"],
      ["06-clientes", "Cadastro de clientes"],
      ["07-livro-caixa", "Livro caixa"],
      ["08-relatorio-vendas", "Relatório de resultado de vendas"],
      ["09-relatorio-margem", "Relatório de margem e comissão"],
    ]),
    featured: true,
  },
  {
    slug: "orion",
    title: "Orion",
    type: "Assistente com IA",
    status: "Em desenvolvimento",
    description:
      "Assistente pessoal com IA que conversa, executa ações e se integra às ferramentas do dia a dia. Toda a inteligência fica numa Core API própria, para que web, celular e futuros dispositivos físicos compartilhem o mesmo núcleo.",
    highlights: [
      "Respostas em streaming (SSE) com orquestração de ferramentas e limites do agent runtime",
      "Tarefas, lembretes e Google Calendar, Gmail e Drive via OAuth, com consentimento por serviço",
      "Cliente MCP por usuário para conectar novas fontes de dados sem mudar o núcleo",
      "Voz gerada no servidor (TTS) e acesso privado pelo celular via Tailscale",
    ],
    stack: ["React", "TypeScript", "Node.js", "Express", "OpenAI API", "MCP", "TypeORM", "PostgreSQL", "Zod", "Google APIs", "Docker"],
    featured: true,
  },
  {
    slug: "producao",
    title: "Controle de Produção",
    type: "Sistema Empresarial",
    status: "Em produção",
    description:
      "Sistema interno para monitoramento de produtividade industrial. Registra operações por colaborador, calcula metas, eficiência e correção em tempo real e entrega um dashboard gerencial por setor com a comparação entre meses.",
    highlights: [
      "Dashboard por setor com eficiência, produção e índice de correção",
      "Fichas de resultado individuais e operações por colaborador",
      "Ordens de produção com variações e cadastro de funcionários",
    ],
    stack: ["React", "TypeScript", "Material UI", "Node.js", "TypeORM", "PostgreSQL", "Docker"],
    images: shots("producao", [
      ["01-dashboard", "Dashboard gerencial por setor"],
      ["01b-dashboard-graficos", "Comparativo de produção entre meses"],
      ["02-resumo-producao", "Resumo de produção"],
      ["02b-fichas-resultados", "Fichas de resultado por colaborador"],
      ["03-operacoes-por-funcionario", "Operações por funcionário"],
      ["04-operacoes-da-funcionaria", "Histórico de operações de uma colaboradora"],
      ["05-detalhe-operacao", "Lançamento de operação"],
      ["05b-detalhe-operacao-resultado", "Resultado calculado da operação"],
      ["06-funcionarios-lista", "Lista de funcionários"],
      ["06b-funcionario-cadastro", "Cadastro de funcionário"],
      ["07-ordens-producao", "Ordens de produção"],
      ["07b-ordem-producao-variacoes", "Variações da ordem de produção"],
    ]),
    featured: true,
  },
  {
    slug: "netsentinel",
    title: "NetSentinel",
    type: "Monitoramento de Rede",
    description:
      "Ferramenta de escaneamento e monitoramento da rede corporativa. Mapeia IPs livres e ocupados, identifica dispositivos não registrados e marca automaticamente como offline os equipamentos que param de responder.",
    highlights: [
      "Varredura da rede com nmap orquestrada por scripts Python",
      "Detecção de dispositivos intrusos e não registrados",
      "Inventário de máquinas por colaborador, com troca de IP e teste de conectividade",
    ],
    stack: ["React", "TypeScript", "Node.js", "TypeORM", "PostgreSQL", "Python", "nmap"],
    images: shots("netsentinel", [
      ["02-dispositivos", "Dispositivos da rede com status em tempo real"],
      ["01-lista-ips", "Mapa de IPs livres e ocupados"],
      ["02b-dispositivos-intrusos", "Dispositivos não registrados em destaque"],
      ["03-registrados", "Inventário de dispositivos registrados"],
    ]),
    featured: true,
  },
  {
    slug: "galego-relojoeiro",
    title: "Galego Relojoeiro",
    type: "Sistema de Gestão",
    description:
      "Plataforma de gerenciamento para relojoaria, integrando ordens de serviço, vendas, estoque e relatórios.",
    stack: ["React", "TypeScript", "Material UI", "Node.js", "TypeORM", "PostgreSQL"],
    featured: false,
  },
  {
    slug: "helpdesk",
    title: "Sistema Help Desk",
    type: "Gestão de Chamados",
    description:
      "Suporte técnico interno com chamados por setor, acompanhamento em tempo real via WebSocket e histórico de interações.",
    stack: ["React", "TypeScript", "Material UI", "Node.js", "Socket.IO", "PostgreSQL"],
    featured: false,
  },
  {
    slug: "helptep",
    title: "Landing Page HelpTep",
    type: "Landing Page",
    description:
      "Página de conversão com foco em apresentação de serviços e captação de leads, otimizada para performance e SEO.",
    stack: ["React", "TypeScript", "CSS"],
    featured: false,
  },
  {
    slug: "barberlup",
    title: "Landing Page BarberLup",
    type: "Site Institucional",
    description:
      "Site institucional para barbearia com serviços, galeria de trabalhos e integração com agendamento online.",
    stack: ["HTML", "CSS", "JavaScript"],
    featured: false,
  },
]
