import { useState } from 'react';
import './style/Skills.css';

const SKILLS_DATA = [
  // Embarcados & Robótica
  {
    name: 'C++',
    category: 'Embarcados & Robótica',
    detail: 'Firmware em tempo real, robôs autônomos e controle',
    accent: 'purple',
  },
  {
    name: 'C',
    category: 'Embarcados & Robótica',
    detail: 'Programação de baixo nível, registradores e drivers',
    accent: 'purple',
  },
  {
    name: 'STM32',
    category: 'Embarcados & Robótica',
    detail: 'Microcontroladores ARM Cortex-M e sistemas de tempo real',
    accent: 'purple',
  },
  {
    name: 'ESP32',
    category: 'Embarcados & Robótica',
    detail: 'Sistemas IoT, telemetria sem fio e sensores',
    accent: 'purple',
  },
  {
    name: 'ROS',
    category: 'Embarcados & Robótica',
    detail: 'Robot Operating System, navegação e simulação',
    accent: 'purple',
  },
  {
    name: 'FreeRTOS',
    category: 'Embarcados & Robótica',
    detail: 'Sistemas operacionais de tempo real e multitarefa',
    accent: 'purple',
  },
  {
    name: 'Arduino',
    category: 'Embarcados & Robótica',
    detail: 'Prototipagem rápida de hardware e atuadores',
    accent: 'purple',
  },

  // Web, Backend & Dados
  {
    name: 'Python',
    category: 'Web, Backend & Dados',
    detail: 'APIs, automação, processamento de dados e IA',
    accent: 'cyan',
  },
  {
    name: 'TypeScript',
    category: 'Web, Backend & Dados',
    detail: 'Aplicações web escaláveis e tipagem segura',
    accent: 'cyan',
  },
  {
    name: 'JavaScript',
    category: 'Web, Backend & Dados',
    detail: 'Desenvolvimento full stack moderno (ES6+)',
    accent: 'cyan',
  },
  {
    name: 'React',
    category: 'Web, Backend & Dados',
    detail: 'Dashboards analíticos, SPAs e interfaces ricas',
    accent: 'cyan',
  },
  {
    name: 'Node.js',
    category: 'Web, Backend & Dados',
    detail: 'Backends orientados a eventos e APIs REST',
    accent: 'cyan',
  },
  {
    name: 'FastAPI',
    category: 'Web, Backend & Dados',
    detail: 'Microsserviços Python assíncronos de alta performance',
    accent: 'cyan',
  },
  {
    name: 'Flask',
    category: 'Web, Backend & Dados',
    detail: 'Serviços backend e integração com robótica',
    accent: 'cyan',
  },
  {
    name: 'PostgreSQL',
    category: 'Web, Backend & Dados',
    detail: 'Modelagem relacional, migrations e Data Warehouse',
    accent: 'cyan',
  },
  {
    name: 'Flutter',
    category: 'Web, Backend & Dados',
    detail: 'Aplicativos móveis multiplataforma (Android/iOS)',
    accent: 'cyan',
  },
  {
    name: 'Kafka & RabbitMQ',
    category: 'Web, Backend & Dados',
    detail: 'Mensageria assíncrona, filas, workers e pipelines ETL',
    accent: 'cyan',
  },
  {
    name: 'HTML5 & CSS3',
    category: 'Web, Backend & Dados',
    detail: 'Interfaces responsivas, animações e acessibilidade',
    accent: 'cyan',
  },

  // IA, Visão & DevOps
  {
    name: 'PyTorch',
    category: 'IA, Visão & DevOps',
    detail: 'Treinamento de redes neurais, visão e inferência',
    accent: 'violet',
  },
  {
    name: 'TensorFlow',
    category: 'IA, Visão & DevOps',
    detail: 'Modelos preditivos, RNNs e séries temporais',
    accent: 'violet',
  },
  {
    name: 'OpenCV',
    category: 'IA, Visão & DevOps',
    detail: 'Visão computacional, homografia e vídeo em tempo real',
    accent: 'violet',
  },
  {
    name: 'YOLO & Edge AI',
    category: 'IA, Visão & DevOps',
    detail: 'Rastreamento ByteTrack e quantização INT8 em Jetson',
    accent: 'violet',
  },
  {
    name: 'Pandas & NumPy',
    category: 'IA, Visão & DevOps',
    detail: 'Análise exploratória, limpeza e engenharia de features',
    accent: 'violet',
  },
  {
    name: 'Docker',
    category: 'IA, Visão & DevOps',
    detail: 'Containerização e orquestração com Docker Compose',
    accent: 'violet',
  },
  {
    name: 'Linux (Ubuntu)',
    category: 'IA, Visão & DevOps',
    detail: 'Desenvolvimento nativo, shell script e embarcados',
    accent: 'violet',
  },
  {
    name: 'Git & CI/CD',
    category: 'IA, Visão & DevOps',
    detail: 'GitHub Actions, GitLab CI e fluxos ágeis em equipe',
    accent: 'violet',
  },
  {
    name: 'Figma & Scrum',
    category: 'IA, Visão & DevOps',
    detail: 'Design de interfaces, prototipação e metodologias ágeis',
    accent: 'violet',
  },
];

const CATEGORIES = [
  'Todas',
  'Embarcados & Robótica',
  'Web, Backend & Dados',
  'IA, Visão & DevOps',
];

function Skills() {
  const [activeCategory, setActiveCategory] = useState('Todas');

  const filteredSkills =
    activeCategory === 'Todas'
      ? SKILLS_DATA
      : SKILLS_DATA.filter((s) => s.category === activeCategory);

  return (
    <section id="habilidades" className="Skills section-wrapper">
      <div className="section-inner">
        <div className="section-header">
          <div className="section-eyebrow">
            <span>🛠️ TECH STACK & FERRAMENTAS</span>
          </div>
          <h2 className="section-title">Habilidades Técnicas</h2>
          <p className="section-subtitle">
            Ecossistema completo de tecnologias que utilizo no mercado, na
            graduação e em projetos de engenharia de software, dados, robótica e IA.
          </p>
          <div className="section-underline"></div>
        </div>

        {/* Filtros por Categoria */}
        <div className="Skills-filters" role="tablist" aria-label="Filtrar habilidades">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              role="tab"
              aria-selected={activeCategory === category}
              className={`Skills-filter-btn ${
                activeCategory === category ? 'active' : ''
              }`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
              <span className="Filter-count">
                {category === 'Todas'
                  ? SKILLS_DATA.length
                  : SKILLS_DATA.filter((s) => s.category === category).length}
              </span>
            </button>
          ))}
        </div>

        {/* Grid de Cards */}
        <div className="Skills-grid">
          {filteredSkills.map((skill) => (
            <div
              key={skill.name}
              className={`Skill-card accent-${skill.accent}`}
            >
              <div className="Skill-card-glow"></div>
              <div className="Skill-card-content">
                <div className="Skill-category">{skill.category}</div>
                <div className="Skill-name">{skill.name}</div>
                <p className="Skill-detail">{skill.detail}</p>
              </div>
              <div className="Skill-corner"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
