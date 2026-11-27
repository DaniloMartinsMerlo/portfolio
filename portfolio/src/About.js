import user_icon from './assets/User_Circle.svg';
import profile_pic from './assets/Me.png';
import './style/About.css';

const PILLARS = [
  {
    icon: '🤖',
    title: 'Robótica Competitiva & Embarcados',
    badge: 'C/C++ • STM32 • ROS',
    description:
      'Desenvolvimento de firmware em tempo real, integração de sensores, controle de motores e algoritmos de tomada de decisão autônoma para robôs em competições de alto nível.',
  },
  {
    icon: '🌐',
    title: 'Engenharia de Software & Full Stack',
    badge: 'React • TypeScript • FastAPI • Microsserviços',
    description:
      'Construção de sistemas completos ponta-a-ponta, integrando backends escaláveis, mensageria (Kafka/RabbitMQ), bancos de dados (PostgreSQL) e interfaces web e mobile modernas.',
  },
  {
    icon: '🧠',
    title: 'IA, Dados & Visão Computacional',
    badge: 'Python • PyTorch • OpenCV • Edge AI',
    description:
      'Pipelines de análise de dados, treinamento de modelos preditivos (RNN/YOLO), visão computacional embarcada (Jetson INT8) e percepção visual para drones e vídeo.',
  },
  {
    icon: '⚙️',
    title: 'Automação, Linux & DevOps',
    badge: 'Docker • CI/CD • Linux Ubuntu',
    description:
      'Padronização de ambientes, containerização de arquiteturas distribuídas com Docker, integração contínua (GitHub Actions / GitLab CI) e desenvolvimento em Linux.',
  },
];

const TIMELINE = [
  {
    type: 'Experiência Profissional',
    role: 'Engenheiro de Dados',
    org: 'Eletromidia',
    period: '2026 – Atualmente',
    highlight: true,
    description:
      'Atuação na engenharia e arquitetura de pipelines de dados, ingestão e processamento de grandes volumes de informações, modelagem de Data Warehouse, automação de fluxos ETL e disponibilização de dados estratégicos para inteligência analítica e produtos de mídia urbana (DOOH).',
    tags: ['Engenharia de Dados', 'Python', 'SQL & Data Warehouse', 'Pipelines ETL', 'Big Data'],
  },
  {
    type: 'Experiência Profissional',
    role: 'Estagiário de Férias de Engenharia de Software (Backend)',
    org: 'BTG Pactual',
    period: 'Jan 2026',
    highlight: true,
    description:
      'Atuei na área de Funds participando do desenvolvimento backend de sistemas internos. Fui responsável pela implementação de um sistema de logs para rastreamento de alterações de dados em telas utilizadas internamente pela empresa, garantindo maior auditabilidade e controle sobre modificações realizadas pelos usuários.',
    tags: ['Backend', 'Engenharia de Software', 'Auditabilidade & Logs', 'Fintech'],
  },
  {
    type: 'Formação Acadêmica',
    role: 'Bacharelado em Engenharia da Computação',
    org: 'Inteli — Instituto de Tecnologia e Liderança',
    period: '2024 – 2027',
    highlight: true,
    description:
      'Graduação orientada pela metodologia PBL (Project-Based Learning), resolvendo desafios reais a cada módulo em parceria com empresas e instituições como Dell Technologies, HC da Unicamp, IPT, Itubombas (Atlas Copco), Eletromidia, Prefeitura de Guarujá e Footstats.',
    tags: ['PBL', 'Engenharia de Computação', 'Projetos Reais', 'Liderança'],
  },
  {
    type: 'Robótica Competitiva & Extensão',
    role: 'Competidor de Competições de Robótica de Alto Nível',
    org: 'Robótica Universitária de Alto Desempenho',
    period: '2024 – Atualmente',
    highlight: false,
    description:
      'Atuação no desenvolvimento de software para robôs de combate e sumô autônomos de alto desempenho, com foco em sistemas embarcados em tempo real, estratégias de competição e integração com mecânica e eletrônica.',
    tags: ['C/C++', 'STM32', 'Sistemas Embarcados', 'Robótica Autônoma'],
  },
  {
    type: 'Robótica Competitiva Internacional',
    role: 'Programador Principal',
    org: 'FRC Sesi Senai Megazord (FIRST Robotics Competition)',
    period: '2020 – 2022',
    highlight: false,
    description:
      'Responsável pela arquitetura e programação de robôs de grande porte para competições de alta complexidade. Participei da etapa internacional em São Francisco (Califórnia, EUA), competindo e colaborando em um ambiente global.',
    tags: ['FIRST Robotics', 'Controle & Automação', 'Etapa Internacional (EUA)'],
  },
  {
    type: 'Base em Robótica & Engenharia',
    role: 'Programador Principal',
    org: 'FLL Sesi Heroes (FIRST LEGO League)',
    period: '2017 – 2020',
    highlight: false,
    description:
      'Desenvolvi a base do meu conhecimento em lógica de programação para sistemas embarcados, design de sistemas mecânicos e resolução de problemas em equipe em ambiente competitivo.',
    tags: ['Robótica Autônoma', 'Sistemas Mecânicos', 'Trabalho em Equipe'],
  },
];

function About() {
  return (
    <section id="sobre" className="About section-wrapper">
      <div className="section-inner">
        <div className="section-header">
          <div className="section-eyebrow">
            <img src={user_icon} className="eyebrow-icon" alt="" />
            <span>TRAJETÓRIA & PERFIL</span>
          </div>
          <h2 className="section-title">Sobre Mim & Experiência</h2>
          <p className="section-subtitle">
            Engenharia de Computação conectando hardware, software distribuído e
            inteligência artificial com foco em impacto real.
          </p>
          <div className="section-underline"></div>
        </div>

        {/* Bio + Foto */}
        <div className="About-hero-card">
          <div className="About-text">
            <h3>
              De microcontroladores em tempo real a arquiteturas de software em
              grande escala
            </h3>
            <p>
              Sou estudante de <strong>Engenharia da Computação no Inteli</strong> e
              atuo como <strong>Engenheiro de Dados na Eletromidia</strong>, além de
              ter passado pelo <strong>BTG Pactual</strong> como Estagiário de
              Engenharia de Software (Backend) na área de Funds, desenvolvendo
              pipelines de dados escaláveis e soluções de rastreabilidade para
              sistemas críticos.
            </p>
            <p>
              Além da experiência corporativa e acadêmica, sou{' '}
              <strong>competidor de competições de robótica de alto nível</strong>,
              atuando no desenvolvimento de software embarcado, controle e
              inteligência para robôs autônomos e de combate — dando continuidade a
              uma jornada de mais de <strong>7 anos</strong> em torneios nacionais e
              internacionais de robótica (FIRST).
            </p>
            <p>
              Gosto de transitar entre o <strong>baixo nível</strong> (firmware em
              C/C++, STM32, ROS, FreeRTOS) e o <strong>alto nível</strong>{' '}
              (engenharia de dados, aplicações Web em React/TypeScript, APIs em
              Python/FastAPI e modelos de Visão Computacional / IA).
            </p>

            <div className="About-quick-badges">
              <span className="quick-badge">📍 São Paulo, SP</span>
              <span className="quick-badge">💼 Eletromidia (Eng. de Dados)</span>
              <span className="quick-badge">🏦 Ex-BTG Pactual (Backend)</span>
              <span className="quick-badge">🎓 Inteli (2024 – 2027)</span>
              <span className="quick-badge">🌎 Inglês Avançado</span>
            </div>
          </div>

          <div className="About-photo-wrapper">
            <div className="Photo-frame">
              <img
                src={profile_pic}
                className="Profile-img"
                alt="Danilo Martins Merlo"
              />
              <div className="Photo-caption">
                <span className="caption-dot"></span>
                <span>Danilo Martins Merlo • Eng. Computação</span>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Frentes de Atuação do GitHub README */}
        <div className="Pillars-grid">
          {PILLARS.map((pillar, idx) => (
            <div key={idx} className="Pillar-card">
              <div className="Pillar-top">
                <span className="Pillar-icon">{pillar.icon}</span>
                <span className="Pillar-badge">{pillar.badge}</span>
              </div>
              <h4>{pillar.title}</h4>
              <p>{pillar.description}</p>
            </div>
          ))}
        </div>

        {/* Linha do Tempo: Experiência, Formação e Extracurriculares */}
        <div className="Timeline-section">
          <h3 className="Timeline-heading">
            Experiência Profissional, Formação & Liderança
          </h3>
          <div className="Timeline-list">
            {TIMELINE.map((item, idx) => (
              <div
                key={idx}
                className={`Timeline-card ${item.highlight ? 'featured' : ''}`}
              >
                <div className="Timeline-marker"></div>
                <div className="Timeline-content">
                  <div className="Timeline-meta">
                    <span className="Timeline-type">{item.type}</span>
                    <span className="Timeline-period">{item.period}</span>
                  </div>
                  <h4 className="Timeline-role">{item.role}</h4>
                  <div className="Timeline-org">{item.org}</div>
                  <p className="Timeline-desc">{item.description}</p>
                  <div className="Timeline-tags">
                    {item.tags.map((t, i) => (
                      <span key={i} className="Timeline-tag">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
