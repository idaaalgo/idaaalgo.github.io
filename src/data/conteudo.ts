// Todos os textos do site ficam aqui. Para atualizar o portfólio, edite este arquivo.

export const pessoa = {
  nome: 'Eduardo',
  sobrenome: 'Idalgo',
  cargo: 'Desenvolvedor Back-end',
  frase: 'Desenvolvo e mantenho sistemas corporativos com C#, Java e SQL Server.',
  local: 'Santo André, SP',
  email: 'eduardoidalgo7@gmail.com',
  linkedin: 'https://www.linkedin.com/in/eduardoidalgo',
  github: 'https://github.com/idaaalgo',
}

export const sobre = [
  'Tenho formação em Ciência da Computação e experiência prática em sistemas corporativos. Na T-Systems, trabalhei com suporte e desenvolvimento de sistemas de automação industrial. Antes, na TIM Brasil, participei do ciclo de demandas de TI, do levantamento de requisitos aos testes e à implantação.',
  'Gosto de entender como um sistema funciona, encontrar a causa de um problema e resolvê-lo. Hoje busco uma vaga em desenvolvimento, com interesse também em front-end, dados e IA.',
]

export type Camada = {
  titulo: string
  descricao: string
  itens: string[]
}

// De cima para baixo, na ordem em que aparecem no sistema 3D.
// A animação foi desenhada para exatamente 4 camadas.
export const camadas: Camada[] = [
  {
    titulo: 'APIs',
    descricao: 'A porta de entrada do sistema: recebe cada pedido e devolve a resposta.',
    itens: ['APIs REST', '.NET', 'Spring', 'PHP'],
  },
  {
    titulo: 'Regras de negócio',
    descricao: 'O que o sistema decide e calcula, em código que outra pessoa consegue manter.',
    itens: ['C#', 'Java', 'Python', 'POO', 'SOLID'],
  },
  {
    titulo: 'Dados',
    descricao: 'Onde a informação fica guardada e como ela é consultada.',
    itens: ['SQL', 'SQL Server', 'MySQL', 'NoSQL'],
  },
  {
    titulo: 'Testes e entrega',
    descricao: 'A base que leva o código com segurança até quem vai usar.',
    itens: ['Testes automatizados', 'TDD', 'CI/CD', 'Git', 'GitLab', 'Linux'],
  },
]

export type Experiencia = {
  empresa: string
  cargo: string
  periodo: string
  local: string
  atividades: string[]
}

export const experiencias: Experiencia[] = [
  {
    empresa: 'T-Systems',
    cargo: 'Desenvolvedor Back-end (estágio)',
    periodo: 'set. 2024 – abr. 2026',
    local: 'São Bernardo do Campo',
    atividades: [
      'Suporte e desenvolvimento de sistemas de automação industrial, com C#, Java e bancos de dados relacionais',
      'Construção de protótipos para testes de sistemas',
    ],
  },
  {
    empresa: 'TIM Brasil',
    cargo: 'DevOps Collection (estágio)',
    periodo: 'dez. 2023 – ago. 2024',
    local: 'São Paulo',
    atividades: [
      'Identificação de requisitos e especificação de demandas de arrecadação e cobrança',
      'Apoio na valoração, no cronograma e na implantação de demandas de TI',
      'Testes internos e abertura de Changes',
    ],
  },
  {
    empresa: 'USCS',
    cargo: 'Monitor Técnico de TI',
    periodo: 'fev. 2023 – dez. 2023',
    local: 'São Caetano do Sul',
    atividades: [
      'Instalação de software e hardware e vistoria dos laboratórios',
      'Apoio a professores e alunos da universidade',
    ],
  },
]

export type Projeto = {
  nome: string
  descricao: string
  tecnologias: string[]
  link?: string
  visual: 'rotas' | 'temas'
}

export const projetos: Projeto[] = [
  {
    nome: 'ScreenMatch',
    descricao:
      'Cadastro de filmes com listagem, criação, edição e exclusão. As páginas são montadas no servidor com Thymeleaf e os dados ficam no MySQL. Feito durante um curso da Alura.',
    tecnologias: ['Java 17', 'Spring Boot', 'Spring Data JPA', 'Thymeleaf', 'MySQL'],
    link: 'https://github.com/idaaalgo/screenmatch',
    visual: 'rotas',
  },
  {
    nome: 'Este portfólio',
    descricao:
      'O site que você está vendo. As animações acompanham a rolagem da página, e há tema claro, tema escuro e versão para celular.',
    tecnologias: ['React', 'TypeScript', 'GSAP', 'CSS Modules', 'Vite'],
    link: 'https://github.com/idaaalgo/idaaalgo.github.io',
    visual: 'temas',
  },
]

// Rotas reais do FilmeController, no repositório do ScreenMatch.
export const rotasScreenMatch = [
  { metodo: 'GET', caminho: '/filmes', acao: 'lista os filmes' },
  { metodo: 'POST', caminho: '/filmes', acao: 'cadastra' },
  { metodo: 'PUT', caminho: '/filmes', acao: 'altera' },
  { metodo: 'DELETE', caminho: '/filmes', acao: 'remove' },
]

export const formacao = {
  curso: 'Ciência da Computação',
  instituicao: 'Universidade São Judas Tadeu (USJT)',
  periodo: '2022 – 2026, concluído',
  observacao: 'Curso iniciado na USCS e concluído na São Judas.',
}

export const idiomas = [
  { nome: 'Português', nivel: 'Nativo' },
  { nome: 'Inglês', nivel: 'Avançado' },
]
