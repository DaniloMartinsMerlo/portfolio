import { useState } from 'react';
import './style/Projects.css';
import { useLanguage } from './LanguageContext';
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
    nameEn: 'xVision — Edge Computer Vision for Sports Analytics',
    partner: 'Footstats',
    period: '2026 • Eng. Computação',
    periodEn: '2026 • Computer Engineering',
    category: 'IA & Visão Computacional',
    categoryEn: 'AI & Computer Vision',
    description:
      'Pipeline de Edge AI e visão computacional que extrai automaticamente o instante do contato, métricas (xG, área ocupada, tipo de jogada) e visão superior 2D do campo a partir de clipes de finalizações de futebol diretamente na borda (NVIDIA Jetson Orin Nano com quantização INT8), acompanhado de plataforma web para inspeção por etapa.',
    descriptionEn:
      'An Edge AI and computer vision pipeline that extracts shot events, xG metrics, play types, and a 2D top-down field view from football clips on-device, paired with a web platform for reviewing each processing stage.',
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
        labelEn: 'Documentation',
        url: 'https://g02-a0b03e.pages.git.inteli.edu.br',
        type: 'docs',
      },
    ],
  },
  {
    name: 'Jaguaru — Plataforma Inteligente de Gestão de Transporte Público',
    nameEn: 'Jaguaru — Intelligent Public Transit Management Platform',
    partner: 'Prefeitura de Guarujá',
    partnerEn: 'Guarujá City Hall',
    period: '2026 • Eng. Computação',
    periodEn: '2026 • Computer Engineering',
    category: 'Full Stack & Dados',
    categoryEn: 'Full Stack & Data',
    description:
      'Ecossistema digital completo para concessão, renovação e acompanhamento do benefício de transporte público gratuito. Integra aplicativo móvel em Flutter para cidadãos, painel administrativo web e arquitetura de microsserviços com FastAPI, PostgreSQL e RabbitMQ, incluindo workers assíncronos de OCR documental e validação facial (FaceMatch).',
    descriptionEn:
      'A digital ecosystem for applying for, renewing, and managing public transit benefits, combining a Flutter mobile app, an administrative web dashboard, and microservices for document OCR and face verification.',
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
    nameEn: 'Loci — DOOH Data Management & Intelligence Platform',
    partner: 'Eletromidia',
    period: '2026 • Eng. Computação',
    periodEn: '2026 • Computer Engineering',
    category: 'Full Stack & Dados',
    categoryEn: 'Full Stack & Data',
    description:
      'Sistema de gestão integrada de dados e campanhas publicitárias para mídia digital em ambientes urbanos conectados. Automatiza a ingestão multicanal (APIs em tempo real via Kafka e pipelines ETL via CSV), consolida métricas em um Data Warehouse e apresenta dashboards especializados em React com filtros geoespaciais e demográficos.',
    descriptionEn:
      'A data and campaign management platform for digital out-of-home media. It automates multi-channel ingestion, consolidates metrics in a data warehouse, and presents geospatial and demographic dashboards.',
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
    nameEn: 'Autonomous Service Robot with Generative AI (Unitree Go2)',
    partner: 'Inteli',
    period: '2025 • Robótica & IA',
    periodEn: '2025 • Robotics & AI',
    category: 'Robótica & Automação',
    categoryEn: 'Robotics & Automation',
    description:
      'Plataforma desenvolvida em parceria com o Inteli para orquestrar tours autônomos pelo campus utilizando o cão-robô quadrúpede Unitree Go2. Integra back-end com serviços de LLM para interação em linguagem natural, APIs de controle do robô e gestão de sessões, front-ends para visitantes e administradores e pipeline de navegação.',
    descriptionEn:
      'A platform developed with Inteli to run autonomous campus tours using the Unitree Go2 quadruped robot, integrating natural-language interaction, robot-control APIs, visitor and admin interfaces, and navigation.',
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
        labelEn: 'Discover Inteli',
        url: 'https://www.inteli.edu.br',
        type: 'docs',
      },
    ],
  },
  {
    name: 'DataPumps — Manutenção Preditiva Industrial com Deep Learning',
    nameEn: 'DataPumps — Industrial Predictive Maintenance with Deep Learning',
    partner: 'Itubombas',
    period: '2025 • Eng. Computação',
    periodEn: '2025 • Computer Engineering',
    category: 'IA & Visão Computacional',
    categoryEn: 'AI & Computer Vision',
    description:
      'Solução de manutenção preditiva para motobombas industriais de alta potência. Combina pipeline de Data Lake / Data Warehouse com modelos de redes neurais recorrentes (RNN) servidos via API para prever a probabilidade de falhas operacionais a partir de telemetria (RPM, pressão, temperatura, horímetro e tensão).',
    descriptionEn:
      'A predictive maintenance solution for industrial pumps, combining data lake and warehouse pipelines with recurrent neural network models that estimate failure risk from equipment telemetry.',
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
        labelEn: 'Documentation',
        url: 'https://inteli-college.github.io/2025-2A-T12-EC07-G02/',
        type: 'docs',
      },
    ],
  },
  {
    name: 'FissurAI — Detecção Inteligente de Fissuras com Drones',
    nameEn: 'FissurAI — Intelligent Drone-Based Crack Detection',
    partner: 'IPT (Instituto de Pesquisas Tecnológicas)',
    partnerEn: 'IPT (Institute for Technological Research)',
    period: '2025 • Eng. Computação',
    periodEn: '2025 • Computer Engineering',
    category: 'IA & Visão Computacional',
    categoryEn: 'AI & Computer Vision',
    description:
      'Aplicação web full-stack e sistema de visão computacional desenvolvidos para automatizar e otimizar a identificação e classificação de fissuras em edificações utilizando imagens de drones em tempo real, reduzindo o tempo de análise manual e centralizando laudos técnicos.',
    descriptionEn:
      'A full-stack web application and computer vision system that identify and classify building cracks from real-time drone imagery, reducing manual review and centralizing technical reports.',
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
        labelEn: 'GitHub Repository',
        url: 'https://github.com/Inteli-College/2025-1B-T12-EC06-G05',
        type: 'repo',
      },
      {
        label: 'Documentação',
        labelEn: 'Documentation',
        url: 'https://inteli-college.github.io/2025-1B-T12-EC06-G05/',
        type: 'docs',
      },
      {
        label: 'Vídeo Demo',
        labelEn: 'Demo Video',
        url: 'https://www.youtube.com/watch?v=mrOvFBTb6Io',
        type: 'live',
      },
    ],
  },
  {
    name: 'Prescript — Automação Robótica para Farmácia Hospitalar',
    nameEn: 'Prescript — Robotic Automation for Hospital Pharmacy',
    partner: 'Hospital de Clínicas da Unicamp',
    partnerEn: 'Unicamp Clinical Hospital',
    period: '2025 • Eng. Computação',
    periodEn: '2025 • Computer Engineering',
    category: 'Robótica & Automação',
    categoryEn: 'Robotics & Automation',
    description:
      'Sistema de automação robótica com braço Dobot Magician e leitura de QR Code integrado a uma interface web para automatizar a coleta de medicamentos e montagem de fitas hospitalares, minimizando erros humanos e otimizando o fluxo de trabalho da equipe farmacêutica.',
    descriptionEn:
      'A robotic automation system combining a Dobot Magician arm, QR-code scanning, and a web interface to streamline medication collection and hospital dose packaging.',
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
        labelEn: 'GitHub Repository',
        url: 'https://github.com/Inteli-College/2025-1A-T12-EC05-G05',
        type: 'repo',
      },
      {
        label: 'Documentação',
        labelEn: 'Documentation',
        url: 'https://inteli-college.github.io/2025-1A-T12-EC05-G05/docs/introdu%C3%A7%C3%A3o',
        type: 'docs',
      },
    ],
  },
  {
    name: 'Otimização de Processos para Linha de Produção',
    nameEn: 'Production Line Process Optimization',
    partner: 'Dell Technologies',
    period: '2024 • Eng. Computação',
    periodEn: '2024 • Computer Engineering',
    category: 'Full Stack & Dados',
    categoryEn: 'Full Stack & Data',
    description:
      'Aplicação web desenvolvida em parceria com a Dell Technologies para centralizar e digitalizar manuais técnicos de montagem na linha de produção, otimizando o treinamento interno, a delegação de tarefas e o acesso rápido à versão mais atualizada dos procedimentos.',
    descriptionEn:
      'A web application developed with Dell Technologies to centralize and digitize production-line assembly manuals, improving training, task assignment, and access to current procedures.',
    image: dell_img,
    tags: ['JavaScript', 'HTML5', 'CSS3', 'Node.js', 'Framework MVC', 'SQL'],
    links: [
      {
        label: 'Repositório GitHub',
        labelEn: 'GitHub Repository',
        url: 'https://github.com/InteliProjects/2024-1B-T13-IN02-G03',
        type: 'repo',
      },
    ],
  },
];

const PROJECT_CATEGORIES = [
  { id: 'Todos', pt: 'Todos', en: 'All' },
  { id: 'IA & Visão Computacional', pt: 'IA & Visão Computacional', en: 'AI & Computer Vision' },
  { id: 'Full Stack & Dados', pt: 'Full Stack & Dados', en: 'Full Stack & Data' },
  { id: 'Robótica & Automação', pt: 'Robótica & Automação', en: 'Robotics & Automation' },
];

const PROJECT_TAGS_EN = {
  'Geolocalização': 'Geolocation',
  'IA Generativa (LLM)': 'Generative AI (LLM)',
  'Visão Computacional': 'Computer Vision',
  'Automação Robótica': 'Robotic Automation',
  'Hardware Dobot': 'Dobot Hardware',
};

function Projects() {
  const { language } = useLanguage();
  const isEnglish = language === 'en';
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
            <span>{isEnglish ? '🚀 ENGINEERING PORTFOLIO' : '🚀 PORTFÓLIO DE ENGENHARIA'}</span>
          </div>
          <h2 className="section-title">
            {isEnglish ? 'Featured Projects' : 'Projetos em Destaque'}
          </h2>
          <p className="section-subtitle">
            {isEnglish
              ? 'Selected products and engineering projects built with industry and academic partners.'
              : 'Produtos e projetos de engenharia desenvolvidos com parceiros da indústria e da academia.'}
          </p>
          <div className="section-underline"></div>
        </div>

        {/* Filtros de Projetos */}
        <div className="Projects-filters">
          {PROJECT_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              className={`Projects-filter-btn ${
                selectedCategory === cat.id ? 'active' : ''
              }`}
              onClick={() => setSelectedCategory(cat.id)}
            >
              {isEnglish ? cat.en : cat.pt}
            </button>
          ))}
        </div>

        {/* Lista de Projetos */}
        <div className="projects-list">
          {filteredProjects.map((project) => (
            <article key={project.name} className="project-card">
              <div className="project-image-wrapper">
                <span className="project-category-badge">
                  {isEnglish ? project.categoryEn : project.category}
                </span>
                <img
                  src={project.image}
                  alt={isEnglish ? project.nameEn : project.name}
                  className="project-img"
                />
              </div>

              <div className="project-content">
                <div className="project-meta">
                  <span className="project-partner">
                    {isEnglish ? 'Partner:' : 'Parceiro:'}{' '}
                    <strong>
                      {isEnglish ? project.partnerEn || project.partner : project.partner}
                    </strong>
                  </span>
                  <span className="project-period">
                    {isEnglish ? project.periodEn : project.period}
                  </span>
                </div>

                <h3 className="project-card-title">
                  {isEnglish ? project.nameEn : project.name}
                </h3>
                <p className="project-card-desc">
                  {isEnglish ? project.descriptionEn : project.description}
                </p>

                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="project-tag">
                      {isEnglish ? PROJECT_TAGS_EN[tag] || tag : tag}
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
                        <span>{isEnglish ? link.labelEn : link.label}</span>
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
