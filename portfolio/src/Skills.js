import { useState } from 'react';
import { useLanguage } from './LanguageContext';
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
    detail: 'Programação de baixo nível',
    accent: 'purple',
  },
  {
    name: 'STM32',
    category: 'Embarcados & Robótica',
    detail: 'Microcontroladores ARM e sistemas de tempo real',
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
    detail: 'Aplicações web escaláveis',
    accent: 'cyan',
  },
  {
    name: 'JavaScript',
    category: 'Web, Backend & Dados',
    detail: 'Desenvolvimento full stack moderno',
    accent: 'cyan',
  },
  {
    name: 'React',
    category: 'Web, Backend & Dados',
    detail: 'Dashboards analíticos e interfaces',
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
    detail: 'Serviços backend',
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
    detail: 'Rastreamento ByteTrack e quantização INT8',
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
    name: 'Linux',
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

const CATEGORY_LABELS_EN = {
  Todas: 'All',
  'Embarcados & Robótica': 'Embedded & Robotics',
  'Web, Backend & Dados': 'Web, Backend & Data',
  'IA, Visão & DevOps': 'AI, Vision & DevOps',
};

const SKILL_DETAILS_EN = {
  'C++': 'Real-time firmware, autonomous robots, and control',
  C: 'Low-level programming',
  STM32: 'ARM microcontrollers and real-time systems',
  ESP32: 'IoT systems, wireless telemetry, and sensors',
  ROS: 'Robot Operating System, navigation, and simulation',
  FreeRTOS: 'Real-time operating systems and multitasking',
  Arduino: 'Rapid hardware and actuator prototyping',
  Python: 'APIs, automation, data processing, and AI',
  TypeScript: 'Scalable web applications',
  JavaScript: 'Modern full-stack development',
  React: 'Analytics dashboards and interfaces',
  'Node.js': 'Event-driven backends and REST APIs',
  FastAPI: 'High-performance asynchronous Python microservices',
  Flask: 'Backend services',
  PostgreSQL: 'Relational modeling, migrations, and data warehouses',
  Flutter: 'Cross-platform mobile apps (Android/iOS)',
  'Kafka & RabbitMQ': 'Asynchronous messaging, queues, workers, and ETL pipelines',
  'HTML5 & CSS3': 'Responsive interfaces, animations, and accessibility',
  PyTorch: 'Neural network training, computer vision, and inference',
  TensorFlow: 'Predictive models, RNNs, and time series',
  OpenCV: 'Computer vision, homography, and real-time video',
  'YOLO & Edge AI': 'ByteTrack tracking and INT8 quantization',
  'Pandas & NumPy': 'Exploratory analysis, data cleaning, and feature engineering',
  Docker: 'Containerization and orchestration with Docker Compose',
  Linux: 'Native development, shell scripting, and embedded systems',
  'Git & CI/CD': 'GitHub Actions, GitLab CI, and agile team workflows',
  'Figma & Scrum': 'Interface design, prototyping, and agile methodologies',
};

function Skills() {
  const { language } = useLanguage();
  const isEnglish = language === 'en';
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
            <span>🛠️ {isEnglish ? 'TECH STACK & TOOLS' : 'TECH STACK & FERRAMENTAS'}</span>
          </div>
          <h2 className="section-title">
            {isEnglish ? 'Technical Skills' : 'Habilidades Técnicas'}
          </h2>
          <p className="section-subtitle">
            {isEnglish
              ? 'Tools and technologies I use across software, data, robotics, and AI projects.'
              : 'Tecnologias que utilizo em projetos de software, dados, robótica e IA.'}
          </p>
          <div className="section-underline"></div>
        </div>

        {/* Filtros por Categoria */}
        <div
          className="Skills-filters"
          role="tablist"
          aria-label={isEnglish ? 'Filter skills' : 'Filtrar habilidades'}
        >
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
              {isEnglish ? CATEGORY_LABELS_EN[category] : category}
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
                <div className="Skill-category">
                  {isEnglish
                    ? CATEGORY_LABELS_EN[skill.category]
                    : skill.category}
                </div>
                <div className="Skill-name">{skill.name}</div>
                <p className="Skill-detail">
                  {isEnglish ? SKILL_DETAILS_EN[skill.name] : skill.detail}
                </p>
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
