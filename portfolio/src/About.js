import user_icon from './assets/User_Circle.svg';
import profile_pic from './assets/Me.png';
import { useLanguage } from './LanguageContext';
import './style/About.css';

const PILLARS = [
  {
    icon: '🤖',
    title: 'Robótica Competitiva & Embarcados',
    titleEn: 'Competitive Robotics & Embedded Systems',
    badge: 'C/C++ • STM32 • ROS',
    badgeEn: 'C/C++ • STM32 • ROS',
    description:
      'Desenvolvimento de firmware em tempo real, integração de sensores, controle de motores e algoritmos de tomada de decisão autônoma para robôs em competições de alto nível.',
    descriptionEn:
      'Real-time firmware, sensor integration, motor control, and autonomous decision-making for competition robots.',
  },
  {
    icon: '🌐',
    title: 'Engenharia de Software & Full Stack',
    titleEn: 'Software Engineering & Full Stack',
    badge: 'React • TypeScript • FastAPI • Microsserviços',
    badgeEn: 'React • TypeScript • FastAPI • Microservices',
    description:
      'Construção de sistemas completos ponta-a-ponta, integrando backends escaláveis, mensageria, bancos de dados e interfaces web e mobile modernas.',
    descriptionEn:
      'End-to-end systems combining scalable backends, messaging, databases, and modern web and mobile interfaces.',
  },
  {
    icon: '🧠',
    title: 'IA & Visão Computacional',
    titleEn: 'AI & Computer Vision',
    badge: 'Python • PyTorch • OpenCV • Edge AI',
    badgeEn: 'Python • PyTorch • OpenCV • Edge AI',
    description:
      'Desenvolvimento de modelos preditivos e sistemas de visão computacional para dispositivos embarcados, drones e análise de vídeo.',
    descriptionEn:
      'Predictive models and computer vision systems for embedded devices, drones, and video analysis.',
  },
  {
    icon: '⚙️',
    title: 'Automação, Linux & DevOps',
    titleEn: 'Automation, Linux & DevOps',
    badge: 'Docker • CI/CD • Linux Ubuntu',
    badgeEn: 'Docker • CI/CD • Ubuntu Linux',
    description:
      'Padronização de ambientes, containerização de arquiteturas distribuídas com Docker, integração contínua e desenvolvimento em Linux.',
    descriptionEn:
      'Environment standardization, containerized distributed architectures, continuous integration, and Linux development.',
  },
];

const TIMELINE = [
  {
    type: 'Experiência Profissional',
    typeEn: 'Professional Experience',
    role: 'Engenheiro de Dados',
    roleEn: 'Data Engineer',
    org: 'Eletromidia',
    period: '2026 – Atualmente',
    periodEn: '2026 – Present',
    highlight: true,
    description:
      'Criação de plataformas para ingestão, tratamento e análise de dados, integrando fontes e transformando informações em recursos confiáveis para inteligência analítica e mídia urbana (DOOH).',
    descriptionEn:
      'Building platforms for data ingestion, processing, and analytics, integrating sources and turning information into reliable resources for business intelligence and digital out-of-home media.',
    tags: ['Plataformas de Dados', 'Python', 'SQL & Data Warehouse', 'Pipelines ETL', 'Big Data'],
    tagsEn: ['Data Platforms', 'Python', 'SQL & Data Warehouse', 'ETL Pipelines', 'Big Data'],
  },
  {
    type: 'Experiência Profissional',
    typeEn: 'Professional Experience',
    role: 'Estagiário de Férias de Engenharia de Software',
    roleEn: 'Software Engineering Vacation Intern',
    org: 'BTG Pactual',
    period: 'Jan 2026',
    periodEn: 'Jan 2026',
    highlight: true,
    description:
      'Atuei na área de Funds participando do desenvolvimento backend de sistemas internos. Fui responsável pela implementação de um sistema de logs para rastreamento de alterações de dados em telas utilizadas internamente pela empresa, garantindo maior auditabilidade e controle sobre modificações realizadas pelos usuários.',
    descriptionEn:
      'In the Funds team, I contributed to internal backend systems and implemented logging to track data changes, improving auditability and control over user actions.',
    tags: ['Backend', 'Engenharia de Software', 'Auditabilidade & Logs', 'Fintech'],
    tagsEn: ['Backend', 'Software Engineering', 'Auditability & Logging', 'Fintech'],
  },
  {
    type: 'Formação Acadêmica',
    typeEn: 'Education',
    role: 'Bacharelado em Engenharia da Computação',
    roleEn: 'BSc in Computer Engineering',
    org: 'Inteli — Instituto de Tecnologia e Liderança',
    period: '2024 – 2027',
    periodEn: '2024 – 2027',
    highlight: true,
    description:
      'Graduação orientada pela metodologia PBL (Project-Based Learning), resolvendo desafios reais a cada módulo em parceria com empresas e instituições como Dell Technologies, HC da Unicamp, IPT, Itubombas, Eletromidia, Prefeitura de Guarujá e Footstats.',
    descriptionEn:
      'A project-based learning program built around real-world challenges in partnership with organizations including Dell Technologies, Unicamp Hospital, IPT, Eletromidia, Guarujá City Hall, and Footstats.',
    tags: ['PBL', 'Engenharia de Computação', 'Projetos Reais', 'Liderança'],
    tagsEn: ['PBL', 'Computer Engineering', 'Industry Projects', 'Leadership'],
  },
  {
    type: 'Robótica Competitiva',
    typeEn: 'Competitive Robotics',
    role: 'Competidor de Robótica',
    roleEn: 'Robotics Competitor',
    org: 'Thunderatz',
    period: '2024 – Atualmente',
    periodEn: '2024 – Present',
    highlight: false,
    description:
      'Participo de competições de robótica de alto nível pela Thunderatz, contribuindo com software e sistemas embarcados para robôs de competição.',
    descriptionEn:
      'I compete in high-level robotics events with Thunderatz, contributing software and embedded systems for competition robots.',
    tags: ['C/C++', 'STM32', 'Sistemas Embarcados', 'Robótica Autônoma'],
    tagsEn: ['C/C++', 'STM32', 'Embedded Systems', 'Autonomous Robotics'],
  },
  {
    type: 'Robótica Competitiva Internacional',
    typeEn: 'International Robotics Competition',
    role: 'Programador Principal',
    roleEn: 'Lead Programmer',
    org: 'FRC Sesi Senai Megazord (FIRST Robotics Competition)',
    period: '2020 – 2022',
    periodEn: '2020 – 2022',
    highlight: false,
    description:
      'Responsável pela arquitetura e programação de robôs de grande porte para competições de alta complexidade. Participei da etapa internacional em São Francisco (Califórnia, EUA), competindo e colaborando em um ambiente global.',
    descriptionEn:
      'Designed and programmed large-scale competition robots and competed internationally in San Francisco, California.',
    tags: ['FIRST Robotics', 'Controle & Automação', 'Etapa Internacional (EUA)'],
    tagsEn: ['FIRST Robotics', 'Control & Automation', 'International Competition (USA)'],
  },
  {
    type: 'Base em Robótica & Engenharia',
    typeEn: 'Robotics & Engineering Foundations',
    role: 'Programador Principal',
    roleEn: 'Lead Programmer',
    org: 'FLL Sesi Heroes (FIRST LEGO League)',
    period: '2017 – 2020',
    periodEn: '2017 – 2020',
    highlight: false,
    description:
      'Desenvolvi a base do meu conhecimento em lógica de programação para sistemas embarcados, design de sistemas mecânicos e resolução de problemas em equipe em ambiente competitivo.',
    descriptionEn:
      'Built a foundation in embedded programming, mechanical systems design, and collaborative problem-solving in a competitive environment.',
    tags: ['Robótica Autônoma', 'Sistemas Mecânicos', 'Trabalho em Equipe'],
    tagsEn: ['Autonomous Robotics', 'Mechanical Systems', 'Teamwork'],
  },
];

function About() {
  const { language } = useLanguage();
  const isEnglish = language === 'en';
  return (
    <section id="sobre" className="About section-wrapper">
      <div className="section-inner">
        <div className="section-header">
          <div className="section-eyebrow">
            <img src={user_icon} className="eyebrow-icon" alt="" />
            <span>{isEnglish ? 'BACKGROUND & PROFILE' : 'TRAJETÓRIA & PERFIL'}</span>
          </div>
          <h2 className="section-title">
            {isEnglish ? 'Experience & Education' : 'Experiência & Formação'}
          </h2>
          <p className="section-subtitle">
            {isEnglish
              ? 'A path through software, data platforms, and competitive robotics.'
              : 'Uma trajetória entre software, plataformas de dados e robótica competitiva.'}
          </p>
          <div className="section-underline"></div>
        </div>

        {/* Bio + Foto */}
        <div className="About-hero-card">
          <div className="About-text">
            <h3>
              {isEnglish
                ? 'Practical experience across engineering teams'
                : 'Experiência prática em equipes de engenharia'}
            </h3>
            {isEnglish ? (
              <>
                <p>
                  I study <strong>Computer Engineering at Inteli</strong> and work as a{' '}
                  <strong>Data Engineer at Eletromidia</strong>. My focus is building
                  platforms that connect data sources, process information, and make it
                  easier to analyze and use in decision-making.
                </p>
                <p>
                  I also interned with the Funds team at <strong>BTG Pactual</strong>,
                  contributing to internal backend systems. That experience showed me
                  how important traceability and reliability are in financial software.
                </p>
                <p>
                  Outside work and university, I compete in high-level robotics with{' '}
                  <strong>Thunderatz</strong>. I enjoy developing software that
                  interacts directly with hardware and turning ideas into systems that
                  work in the real world.
                </p>
                <p>
                  Moving between data platforms, software, and embedded systems is what
                  keeps engineering interesting to me: each project brings a different
                  problem to understand and solve.
                </p>
              </>
            ) : (
              <>
                <p>
                  Estudo <strong>Engenharia da Computação no Inteli</strong> e atuo como{' '}
                  <strong>Engenheiro de Dados na Eletromidia</strong>. Meu foco é criar
                  plataformas que conectam fontes de dados, tratam informações e
                  facilitam seu uso em análises e tomadas de decisão.
                </p>
                <p>
                  Também estagiei na área de Funds do <strong>BTG Pactual</strong>,
                  contribuindo com sistemas backend internos. Essa experiência me
                  mostrou a importância da rastreabilidade e da confiabilidade em
                  sistemas financeiros.
                </p>
                <p>
                  Fora do trabalho e da universidade, participo de competições de
                  robótica de alto nível pela <strong>Thunderatz</strong>. Gosto de
                  desenvolver software que interage diretamente com o hardware e de
                  transformar ideias em sistemas que funcionam no mundo real.
                </p>
                <p>
                  Transitar entre plataformas de dados, software e sistemas embarcados
                  é o que me motiva na engenharia: cada projeto traz um problema novo
                  para entender e resolver.
                </p>
              </>
            )}
          </div>

          <div className="About-photo-wrapper">
            <div className="Photo-frame">
              <img
                src={profile_pic}
                className="Profile-img"
                alt="Danilo Martins Merlo"
              />
            </div>
          </div>
        </div>

        {/* 4 Frentes de Atuação do GitHub README */}
        <div className="Pillars-grid">
          {PILLARS.map((pillar, idx) => (
            <div key={idx} className="Pillar-card">
              <div className="Pillar-top">
                <span className="Pillar-icon">{pillar.icon}</span>
                <span className="Pillar-badge">
                  {isEnglish ? pillar.badgeEn : pillar.badge}
                </span>
              </div>
              <h4>{isEnglish ? pillar.titleEn : pillar.title}</h4>
              <p>{isEnglish ? pillar.descriptionEn : pillar.description}</p>
            </div>
          ))}
        </div>

        {/* Linha do Tempo: Experiência, Formação e Extracurriculares */}
        <div className="Timeline-section">
          <h3 className="Timeline-heading">
            {isEnglish ? 'Experience, Education & Activities' : 'Experiência, Formação & Atividades'}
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
                    <span className="Timeline-type">
                      {isEnglish ? item.typeEn : item.type}
                    </span>
                    <span className="Timeline-period">
                      {isEnglish ? item.periodEn : item.period}
                    </span>
                  </div>
                  <h4 className="Timeline-role">
                    {isEnglish ? item.roleEn : item.role}
                  </h4>
                  <div className="Timeline-org">{item.org}</div>
                  <p className="Timeline-desc">
                    {isEnglish ? item.descriptionEn : item.description}
                  </p>
                  <div className="Timeline-tags">
                    {(isEnglish ? item.tagsEn : item.tags).map((t, i) => (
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
