import { useState } from 'react';
import './style/Projects.css';
import github from './assets/Github.svg';
import inteli_img from './assets/inteli.png';
import dell_img from './assets/dell.png';
import xvision_img from './assets/xvision.png';
import jaguaru_img from './assets/jaguaru.png';
import loci_img from './assets/loci.jpg';
import datapumps_img from './assets/datapumps.svg';
import fissurai_img from './assets/fissurai.png';
import prescript_img from './assets/prescript.png';

const PROJECTS_DATA = [
  {
    name: 'xVision — Visão Computacional na Borda para Análise Esportiva',
    partner: 'Footstats',
    period: '2026 • Eng. Computação',
    category: 'IA & Visão Computacional',
    description:
      'Pipeline de Edge AI e visão computacional que extrai automaticamente o instante do contato, métricas (xG, área ocupada, tipo de jogada) e visão superior 2D do campo a partir de clipes de finalizações de futebol diretamente na borda (NVIDIA Jetson Orin Nano com quantização INT8), acompanhado de plataforma web para inspeção por etapa.',
    image: xvision_img,
    tags: [
      'Python',
      'PyTorch',
      'OpenCV',
      'YOLO & ByteTrack',
      'Jetson INT8 (Edge AI)',
      'React',
      'Docker',
    ],
    links: [
      {
        label: 'Documentação',
        url: 'https://g02-a0b03e.pages.git.inteli.edu.br',
        type: 'docs',
      },
    ],
  },
  {
    name: 'Jaguaru — Plataforma Inteligente de Gestão de Transporte Público',
    partner: 'Prefeitura de Guarujá',
    period: '2026 • Eng. Computação',
    category: 'Full Stack & Dados',
    description:
      'Ecossistema digital completo para concessão, renovação e acompanhamento do benefício de transporte público gratuito. Integra aplicativo móvel em Flutter para cidadãos, painel administrativo web e arquitetura de microsserviços com FastAPI, PostgreSQL e RabbitMQ, incluindo workers assíncronos de OCR documental e validação facial (FaceMatch).',
    image: jaguaru_img,
    tags: [
      'Flutter',
      'React',
      'Python',
      'FastAPI',
      'PostgreSQL',
      'RabbitMQ',
      'Docker',
      'OCR & FaceMatch',
    ],
    links: [],
  },
  {
    name: 'Loci — Plataforma de Gestão e Inteligência de Dados DOOH',
    partner: 'Eletromidia',
    period: '2026 • Eng. Computação',
    category: 'Full Stack & Dados',
    description:
      'Sistema de gestão integrada de dados e campanhas publicitárias para mídia digital em ambientes urbanos conectados. Automatiza a ingestão multicanal (APIs em tempo real via Kafka e pipelines ETL via CSV), consolida métricas em um Data Warehouse e apresenta dashboards especializados em React com filtros geoespaciais e demográficos.',
    image: loci_img,
    tags: [
      'React',
      'Python',
      'Apache Kafka',
      'ETL & Data Warehouse',
      'PostgreSQL',
      'Docker',
      'Geolocalização',
    ],
    links: [],
  },
  {
    name: 'Robô de Serviço Autônomo com IA Generativa (Unitree Go2)',
    partner: 'Inteli',
    period: '2025 • Robótica & IA',
    category: 'Robótica & Automação',
    description:
      'Plataforma desenvolvida em parceria com o Inteli para orquestrar tours autônomos pelo campus utilizando o cão-robô quadrúpede Unitree Go2. Integra back-end com serviços de LLM para interação em linguagem natural, APIs de controle do robô e gestão de sessões, front-ends para visitantes e administradores e pipeline de navegação.',
    image: inteli_img,
    tags: [
      'ROS',
      'Python',
      'IA Generativa (LLM)',
      'Unitree Go2',
      'React',
      'TypeScript',
    ],
    links: [
      {
        label: 'Conhecer o Inteli',
        url: 'https://www.inteli.edu.br',
        type: 'docs',
      },
    ],
  },
  {
    name: 'DataPumps — Manutenção Preditiva Industrial com Deep Learning',
    partner: 'Itubombas (Atlas Copco)',
    period: '2025 • Eng. Computação',
    category: 'IA & Visão Computacional',
    description:
      'Solução de manutenção preditiva para motobombas industriais de alta potência. Combina pipeline de Data Lake / Data Warehouse com modelos de redes neurais recorrentes (RNN) servidos via API para prever a probabilidade de falhas operacionais a partir de telemetria (RPM, pressão, temperatura, horímetro e tensão).',
    image: datapumps_img,
    tags: [
      'Python',
      'RNN / Deep Learning',
      'FastAPI',
      'Data Lake & DW',
      'Pandas',
      'React',
      'Docker',
    ],
    links: [
      {
        label: 'Documentação',
        url: 'https://inteli-college.github.io/2025-2A-T12-EC07-G02/',
        type: 'docs',
      },
    ],
  },
  {
    name: 'FissurAI — Detecção Inteligente de Fissuras com Drones',
    partner: 'IPT (Instituto de Pesquisas Tecnológicas)',
    period: '2025 • Eng. Computação',
    category: 'IA & Visão Computacional',
    description:
      'Aplicação web full-stack e sistema de visão computacional desenvolvidos para automatizar e otimizar a identificação e classificação de fissuras em edificações utilizando imagens de drones em tempo real, reduzindo o tempo de análise manual e centralizando laudos técnicos.',
    image: fissurai_img,
    tags: [
      'React',
      'TypeScript',
      'Python',
      'Visão Computacional',
      'OpenCV',
      'YOLO',
      'Drones',
    ],
    links: [
      {
        label: 'Repositório GitHub',
        url: 'https://github.com/Inteli-College/2025-1B-T12-EC06-G05',
        type: 'repo',
      },
      {
        label: 'Documentação',
        url: 'https://inteli-college.github.io/2025-1B-T12-EC06-G05/',
        type: 'docs',
      },
      {
        label: 'Vídeo Demo',
        url: 'https://www.youtube.com/watch?v=mrOvFBTb6Io',
        type: 'live',
      },
    ],
  },
  {
    name: 'Prescript — Automação Robótica para Farmácia Hospitalar',
    partner: 'Hospital de Clínicas da Unicamp',
    period: '2025 • Eng. Computação',
    category: 'Robótica & Automação',
    description:
      'Sistema de automação robótica com braço Dobot Magician e leitura de QR Code integrado a uma interface web para automatizar a coleta de medicamentos e montagem de fitas hospitalares, minimizando erros humanos e otimizando o fluxo de trabalho da equipe farmacêutica.',
    image: prescript_img,
    tags: [
      'React',
      'TypeScript',
      'Python',
      'Hardware Dobot',
      'Flask',
      'Automação Robótica',
    ],
    links: [
      {
        label: 'Repositório GitHub',
        url: 'https://github.com/Inteli-College/2025-1A-T12-EC05-G05',
        type: 'repo',
      },
      {
        label: 'Documentação',
        url: 'https://inteli-college.github.io/2025-1A-T12-EC05-G05/docs/introdu%C3%A7%C3%A3o',
        type: 'docs',
      },
    ],
  },
  {
    name: 'Otimização de Processos para Linha de Produção',
    partner: 'Dell Technologies',
    period: '2024 • Eng. Computação',
    category: 'Full Stack & Dados',
    description:
      'Aplicação web desenvolvida em parceria com a Dell Technologies para centralizar e digitalizar manuais técnicos de montagem na linha de produção, otimizando o treinamento interno, a delegação de tarefas e o acesso rápido à versão mais atualizada dos procedimentos.',
    image: dell_img,
    tags: ['JavaScript', 'HTML5', 'CSS3', 'Node.js', 'Framework MVC', 'SQL'],
    links: [
      {
        label: 'Repositório GitHub',
        url: 'https://github.com/InteliProjects/2024-1B-T13-IN02-G03',
        type: 'repo',
      },
    ],
  },
];

const PROJECT_CATEGORIES = [
  'Todos',
  'IA & Visão Computacional',
  'Full Stack & Dados',
  'Robótica & Automação',
];

function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('Todos');

  const filteredProjects =
    selectedCategory === 'Todos'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.category === selectedCategory);

  return (
    <section id="projetos" className="projects-container section-wrapper">
      <div className="section-inner">
        <div className="section-header">
          <div className="section-eyebrow">
            <span>🚀 PORTFÓLIO DE ENGENHARIA</span>
          </div>
          <h2 className="section-title">Projetos em Destaque</h2>
          <p className="section-subtitle">
            Soluções reais desenvolvidas em parceria com grandes empresas e
            instituições durante minha graduação em Engenharia da Computação no
            Inteli.
          </p>
          <div className="section-underline"></div>
        </div>

        {/* Filtros de Projetos */}
        <div className="Projects-filters">
          {PROJECT_CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`Projects-filter-btn ${
                selectedCategory === cat ? 'active' : ''
              }`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Lista de Projetos */}
        <div className="projects-list">
          {filteredProjects.map((project, index) => (
            <article key={project.name} className="project-card">
              <div className="project-image-wrapper">
                <span className="project-category-badge">{project.category}</span>
                <img
                  src={project.image}
                  alt={project.name}
                  className="project-img"
                />
              </div>

              <div className="project-content">
                <div className="project-meta">
                  <span className="project-partner">
                    Parceiro: <strong>{project.partner}</strong>
                  </span>
                  <span className="project-period">{project.period}</span>
                </div>

                <h3 className="project-card-title">{project.name}</h3>
                <p className="project-card-desc">{project.description}</p>

                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="project-tag">
                      {tag}
                    </span>
                  ))}
                </div>

                {project.links.length > 0 && (
                  <div className="project-links">
                    {project.links.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`project-link-btn ${link.type}`}
                      >
                        {link.type === 'repo' && (
                          <img src={github} className="img_github" alt="" />
                        )}
                        <span>{link.label}</span>
                        <span className="link-arrow">↗</span>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
