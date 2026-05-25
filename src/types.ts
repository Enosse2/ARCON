export interface ServiceItem {
  id: string;
  icon: string; // lucide icon name
  title: string;
  description: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: "civil" | "construcao" | "estrutural" | "fiscalizacao" | "habitacao" | "consultoria";
  categoryLabel: string;
  location: string;
  image: string;
  description: string;
}

export interface WorkStep {
  number: number;
  title: string;
  description: string;
}

export interface ChoiceCard {
  icon: string; // lucide icon name
  title: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  image: string;
  rating: number;
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "civil-eng",
    icon: "HardHat",
    title: "Engenharia Civil",
    description: "Criação, execução e coordenação de infraestruturas seguras e otimizadas para o dinamismo urbano e durabilidade de longo prazo.",
  },
  {
    id: "buildings-const",
    icon: "Building2",
    title: "Construção de Edifícios",
    description: "Execução residencial e comercial de alto padrão com acompanhamento minucioso, assegurando o cumprimento de normas globais de construção.",
  },
  {
    id: "structural-proj",
    icon: "Ruler",
    title: "Projectos Estruturais",
    description: "Dimensionamento e desenho técnico detalhado em betão armado e estruturas metálicas que geram eficiência e segurança total às fundações.",
  },
  {
    id: "fiscalizacao",
    icon: "ShieldCheck",
    title: "Fiscalização de Obras",
    description: "Controlo independente de qualidade, segurança do trabalho, gestão do cronograma e auditorias estruturais estritas em todas as fases.",
  },
  {
    id: "habitacao",
    icon: "Home",
    title: "Habitação & Urbanismo",
    description: "Desenvolvimento de planos urbanísticos e conjuntos habitacionais modernos, sustentáveis e integrados à topografia moçambicana.",
  },
  {
    id: "consultoria",
    icon: "ClipboardCheck",
    title: "Consultoria e Orçamentação",
    description: "Estudos de viabilidade económica refinados, levantamento técnico de materiais e formulação de propostas de custos transparentes.",
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "p1",
    title: "Residencial Triunfo",
    category: "habitacao",
    categoryLabel: "Habitação & Urbanismo",
    location: "Bairro do Triunfo, Maputo",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800",
    description: "Moradia unifamiliar de luxo de design contemporâneo. Integração termoclimática excelente e estrutura em betão armado projetado de alta resistência.",
  },
  {
    id: "p2",
    title: "Torre Corporativa Arcon Mabote",
    category: "construcao",
    categoryLabel: "Construção de Edifícios",
    location: "Av. Sebastião Mabote, Maputo",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800",
    description: "Edifício comercial multiusos com fachada em vidro de alta eficiência energética e soluções de fundações profundas adaptadas às características do solo.",
  },
  {
    id: "p3",
    title: "Pavilhão Industrial Beluluane",
    category: "estrutural",
    categoryLabel: "Projectos Estruturais",
    location: "Parque Industrial de Beluluane, Boane",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=800",
    description: "Projeto e fabrico estrutural de pórticos de grandes vãos metálicos para alojar linhas de produção industriais complexas e logística pesada.",
  },
  {
    id: "p4",
    title: "Condomínio Costa do Sol",
    category: "habitacao",
    categoryLabel: "Habitação & Urbanismo",
    location: "Costa do Sol, Maputo",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800",
    description: "Planeamento urbano e infraestruturas técnicas (vias, esgotos, eletricidade) para 12 residências integradas com paisagismo costeiro.",
  },
  {
    id: "p5",
    title: "Ponte e Vias de Acesso Sofala",
    category: "civil",
    categoryLabel: "Engenharia Civil",
    location: "Beira, Sofala",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=800",
    description: "Reabilitação estrutural crítica das fundações de encontros de pontes e requalificação rodoviária para resistência reforçada contra intempéries.",
  },
  {
    id: "p6",
    title: "Fiscalização Shopping Maputo",
    category: "fiscalizacao",
    categoryLabel: "Fiscalização de Obras",
    location: "Polana Cimento, Maputo",
    image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=800",
    description: "Auditoria contínua de segurança, fornecimento de materiais betuminosos e monitorização de desvios métricos com tolerância zero.",
  },
];

export const WORK_STEPS: WorkStep[] = [
  {
    number: 1,
    title: "Consulta Inicial",
    description: "Análise prévia do vosso plano, vistoria detalhada de terrenos, alinhamento técnico e levantamento de necessidades regulamentares primárias.",
  },
  {
    number: 2,
    title: "Projecto Técnico",
    description: "Desenho detalhado de maquetas 3D, cálculos de cargas e elaboração técnica orçamental completa antes do início da mobilização.",
  },
  {
    number: 3,
    title: "Execução da Obra",
    description: "Edificação com materiais certificados de topo, acompanhamento técnico diário e segurança sob o mais rigoroso controlo.",
  },
  {
    number: 4,
    title: "Entrega & Suporte",
    description: "Vistoria técnica final minuciosa, emissão de termos de conformidade e assistência pós-obra contínua com garantia de estrutura.",
  },
];

export const WHY_CHOOSE_DATA: ChoiceCard[] = [
  {
    icon: "Cpu",
    title: "Tecnologia Avançada",
    description: "Uso de ferramentas digitais de ponta para simulação de carga, deteção de incompatibilidades e planeamento estrutural rigoroso (BIM).",
  },
  {
    icon: "ShieldAlert",
    title: "Segurança Garantida",
    description: "Rigidez no cumprimento das leis internacionais e locais de segurança rodoviária e de habitação, reduzindo riscos para zero.",
  },
  {
    icon: "BarChart3",
    title: "Transparência Total",
    description: "Relatórios de evolução contínuos com orçamentos detalhados atualizados sem custos adicionais fictícios nas vossas faturas.",
  },
  {
    icon: "Handshake",
    title: "Parceria de Longo Prazo",
    description: "Disponibilidade imediata para expansões futuras, otimizações estruturais e manutenção técnica continuada do vosso património.",
  },
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: "t1",
    name: "Dr. Amílcar Sitoe",
    role: "Diretor de Infraestruturas",
    company: "Moçambique Investimentos",
    content: "A ARCON Engenharia entregou o nosso pavilhão em Beluluane no prazo exato e com uma precisão estrutural brilhante. O nível técnico da equipa é exemplar.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150",
    rating: 5,
  },
  {
    id: "t2",
    name: "Engª. Luísa Mambuíque",
    role: "Gestora de Portfólio",
    company: "Imobiliária Triunfo",
    content: "Como engenheira civil, valorizo muito o rigor técnico. A ARCON sobressaiu extraordinariamente nos cálculos estruturais de fundações do condomínio costeiro.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150",
    rating: 5,
  },
  {
    id: "t3",
    name: "Dr. Adelino Mondlane",
    role: "Proprietário Residencial",
    company: "Particular",
    content: "Acompanharam a construção da minha vivenda no Triunfo do primeiro ao último dia. Transparência impecável em cada metro cúbico de betão e vergalhões.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150",
    rating: 5,
  },
];
