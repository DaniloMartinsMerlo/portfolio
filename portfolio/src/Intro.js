import { useState, useEffect } from 'react';
import arrow_icon from './assets/Chevron_Right_Duo.svg';
import download_icon from './assets/Download.svg';
import './style/Intro.css';

const ROLES = [
  'Engenheiro de Dados @ Eletromidia',
  'Estudante de Engenharia da Computação @ Inteli',
  'Desenvolvedor Full Stack, Sistemas Embarcados & IA',
  'Competidor de Competições de Robótica de Alto Nível',
  'Ex-Estagiário de Engenharia de Software @ BTG Pactual',
];

function Intro() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [showResumeModal, setShowResumeModal] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handlePrintResume = () => {
    window.print();
  };

  return (
    <section id="inicio" className="Intro">
      <div className="Intro-container">
        {/* Coluna Esquerda: Apresentação */}
        <div className="Intro-content">
          <div className="Intro-status-badge">
            <span className="status-dot"></span>
            <span>São Paulo, SP • Engenharia de Computação, Robótica & IA</span>
          </div>

          <p className="Intro-eyebrow">DANILO MARTINS MERLO // PORTFÓLIO</p>

          <h1 className="Intro-title">
            Do <span className="gradient-text">Firmware em Tempo Real</span> a{' '}
            <span className="gradient-text-cyan">Sistemas Full Stack & IA</span>
          </h1>

          <div className="Intro-role-switcher" aria-live="polite">
            <span className="role-prompt">&gt;</span>
            <span key={roleIndex} className="role-text">
              {ROLES[roleIndex]}
            </span>
          </div>

          <p className="Intro-description">
            Estudante de <strong>Engenharia da Computação no Inteli</strong>,{' '}
            <strong>Engenheiro de Dados na Eletromidia</strong> e{' '}
            <strong>competidor de competições de robótica de alto nível</strong>.
            Transito entre o baixo nível (microcontroladores, C/C++, STM32, ROS) e o
            alto nível (engenharia de dados, arquitetura Web, microsserviços, Visão
            Computacional e Edge AI) para construir produtos que conectam software
            inteligente ao mundo real.
          </p>

          <div className="Intro-buttons">
            <button className="btn-primary" onClick={() => scrollTo('projetos')}>
              <span>Ver Projetos</span>
              <img src={arrow_icon} className="arrow-icon" alt="" />
            </button>

            <button className="btn-secondary" onClick={() => scrollTo('contato')}>
              Entrar em Contato
            </button>

            <button
              className="btn-outline"
              onClick={() => setShowResumeModal(true)}
            >
              <span>Currículo (CV)</span>
              <img src={download_icon} className="download-icon" alt="" />
            </button>
          </div>

          {/* Links Rápidos do GitHub README */}
          <div className="Intro-socials">
            <a
              href="https://www.linkedin.com/in/danilo-martins-merlo-381b76228/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill"
            >
              LinkedIn ↗
            </a>
            <a
              href="https://github.com/DaniloMartinsMerlo"
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill"
            >
              GitHub ↗
            </a>
            <a href="mailto:danilo.merlo@sou.inteli.edu.br" className="social-pill">
              danilo.merlo@sou.inteli.edu.br
            </a>
            <a
              href="https://www.instagram.com/danilomm__/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill"
            >
              @danilomm__
            </a>
          </div>
        </div>

        {/* Coluna Direita: Terminal YAML + Métricas */}
        <div className="Intro-visual">
          <div className="Terminal-card">
            <div className="Terminal-header">
              <div className="Terminal-dots">
                <span className="dot red"></span>
                <span className="dot yellow"></span>
                <span className="dot green"></span>
              </div>
              <span className="Terminal-title">danilo@portfolio:~/profile.yaml</span>
            </div>
            <div className="Terminal-body">
              <pre>
                <code>
                  <span className="yaml-key">nome:</span>{' '}
                  <span className="yaml-str">"Danilo Martins Merlo"</span>
                  {'\n'}
                  <span className="yaml-key">localizacao:</span>{' '}
                  <span className="yaml-str">"São Paulo, SP - Brasil 🇧🇷"</span>
                  {'\n'}
                  <span className="yaml-key">formacao:</span>{' '}
                  <span className="yaml-str">"Eng. Computação @ Inteli (2024-2027)"</span>
                  {'\n'}
                  <span className="yaml-key">experiencia:</span>{' '}
                  <span className="yaml-str">
                    "Eletromidia (Eng. Dados) | BTG Pactual (Backend)"
                  </span>
                  {'\n'}
                  <span className="yaml-key">robotica:</span>{' '}
                  <span className="yaml-str">
                    "Competidor em Competições de Robótica de Alto Nível"
                  </span>
                  {'\n'}
                  <span className="yaml-key">areas_de_foco:</span>
                  {'\n  - '}
                  <span className="yaml-cyan">
                    "Sistemas Embarcados, Robótica Autônoma & IoT"
                  </span>
                  {'\n  - '}
                  <span className="yaml-cyan">
                    "Engenharia de Software & Full Stack"
                  </span>
                  {'\n  - '}
                  <span className="yaml-cyan">
                    "IA, Ciência de Dados & Visão Computacional"
                  </span>
                </code>
              </pre>
            </div>
          </div>

          <div className="Intro-stats-grid">
            <div className="Stat-box">
              <span className="Stat-value">8+</span>
              <span className="Stat-label">Projetos Reais com Empresas</span>
            </div>
            <div className="Stat-box">
              <span className="Stat-value">7+ anos</span>
              <span className="Stat-label">Competições de Robótica de Alto Nível</span>
            </div>
            <div className="Stat-box">
              <span className="Stat-value">25+</span>
              <span className="Stat-label">Tecnologias de Firmware à Nuvem</span>
            </div>
          </div>
        </div>
      </div>

      {/* Modal do Currículo Completo (CV) */}
      {showResumeModal && (
        <div
          className="Resume-modal-overlay"
          onClick={() => setShowResumeModal(false)}
        >
          <div
            className="Resume-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="Resume-modal-toolbar">
              <div>
                <strong>Currículo — Danilo Martins Merlo</strong>
                <span className="Resume-modal-sub">
                  Visualização pronta para impressão / salvar em PDF
                </span>
              </div>
              <div className="Resume-modal-actions">
                <button className="btn-print" onClick={handlePrintResume}>
                  🖨️ Imprimir / Salvar PDF
                </button>
                <button
                  className="btn-close-modal"
                  onClick={() => setShowResumeModal(false)}
                >
                  ✕
                </button>
              </div>
            </div>

            <div className="Resume-sheet">
              <header className="Resume-sheet-header">
                <h2>Danilo Martins Merlo</h2>
                <p>
                  São Paulo, SP | (11) 95605-7899 | danilommerlo@gmail.com |
                  danilo.merlo@sou.inteli.edu.br
                </p>
                <p>
                  linkedin.com/in/danilo-martins-merlo-381b76228 |
                  github.com/DaniloMartinsMerlo
                </p>
              </header>

              <section className="Resume-section">
                <h3>Objetivo</h3>
                <p>
                  Busco uma oportunidade de estágio em engenharia de software para
                  aplicar minhas habilidades em desenvolvimento de sistemas, sistemas
                  embarcados, inteligência artificial e automação de processos. Tenho
                  interesse em contribuir para produtos digitais de grande escala,
                  desenvolvendo soluções eficientes que apoiem a evolução do produto e a
                  melhoria da experiência do usuário.
                </p>
              </section>

              <section className="Resume-section">
                <h3>Formação</h3>
                <div className="Resume-row">
                  <strong>
                    Inteli - Instituto de Tecnologia e Liderança — Engenharia da
                    Computação
                  </strong>
                  <span>2024 – 2027</span>
                </div>
                <p>
                  Instituto com aulas orientadas pela metodologia PBL (Project-Based
                  Learning) em parceria com empresas líderes de mercado, utilizando
                  problemas reais para guiar o ensino prático em engenharia de software,
                  sistemas embarcados, dados e IA.
                </p>
              </section>

              <section className="Resume-section">
                <h3>Experiência Profissional</h3>
                <div className="Resume-item">
                  <div className="Resume-row">
                    <strong>Eletromidia — Engenheiro de Dados</strong>
                    <span>2026 – Atualmente</span>
                  </div>
                  <p>
                    Atuação na arquitetura e engenharia de pipelines de dados,
                    automação de processos ETL, modelagem de Data Warehouse e
                    integração de fontes de dados para inteligência analítica.
                  </p>
                </div>
                <div className="Resume-item">
                  <div className="Resume-row">
                    <strong>
                      BTG Pactual — Estagiário de Férias de Engenharia de Software
                      (Backend)
                    </strong>
                    <span>Jan 2026</span>
                  </div>
                  <p>
                    Atuei na área de Funds, participando do desenvolvimento backend de
                    sistemas internos. Fui responsável pela implementação de um sistema de
                    logs para rastreamento de alterações de dados em telas utilizadas
                    internamente pela empresa, garantindo maior auditabilidade e controle
                    sobre modificações realizadas pelos usuários.
                  </p>
                </div>
              </section>

              <section className="Resume-section">
                <h3>Projetos Acadêmicos em Destaque</h3>
                <div className="Resume-item">
                  <div className="Resume-row">
                    <strong>
                      xVision — Visão Computacional na Borda para a Footstats
                    </strong>
                    <span>Ago 2026 – Out 2026</span>
                  </div>
                  <p>
                    Pipeline de Edge AI (NVIDIA Jetson Orin Nano, quantização INT8,
                    YOLO/ByteTrack e homografia) e plataforma web para extrair eventos e
                    métricas de finalizações em jogos de futebol diretamente na borda.
                  </p>
                </div>
                <div className="Resume-item">
                  <div className="Resume-row">
                    <strong>
                      Jaguaru — Plataforma de Gestão de Transporte Público (Guarujá)
                    </strong>
                    <span>Abr 2026 – Jun 2026</span>
                  </div>
                  <p>
                    Ecossistema com aplicativo móvel Flutter, painel web administrativo e
                    microsserviços FastAPI/RabbitMQ com OCR documental e FaceMatch para
                    concessão e validação de gratuidade no transporte público.
                  </p>
                </div>
                <div className="Resume-item">
                  <div className="Resume-row">
                    <strong>
                      Loci — Plataforma de Inteligência de Dados para a Eletromidia
                    </strong>
                    <span>Fev 2026 – Abr 2026</span>
                  </div>
                  <p>
                    Plataforma full-stack de ingestão multicanal (Kafka/ETL), Data
                    Warehouse e dashboards analíticos em React com geolocalização para
                    campanhas de mídia urbana (DOOH).
                  </p>
                </div>
                <div className="Resume-item">
                  <div className="Resume-row">
                    <strong>
                      FissurAI — Automação de Análise de Imagens para o IPT
                    </strong>
                    <span>Abr 2025 – Jun 2025</span>
                  </div>
                  <p>
                    Aplicação web full-stack (React, TypeScript, Python, Visão
                    Computacional) para automatizar a identificação de fissuras em
                    edificações utilizando imagens de drones.
                  </p>
                </div>
                <div className="Resume-item">
                  <div className="Resume-row">
                    <strong>
                      Prescript — Sistema de Automação Robótica para o HC da Unicamp
                    </strong>
                    <span>Fev 2025 – Abr 2025</span>
                  </div>
                  <p>
                    Interface web integrada ao braço robótico Dobot e leitura de QR Code
                    para automatizar a coleta de medicamentos e montagem de fitas
                    hospitalares (React, Python, TypeScript).
                  </p>
                </div>
              </section>

              <section className="Resume-section">
                <h3>Atividades Extracurriculares</h3>
                <div className="Resume-item">
                  <div className="Resume-row">
                    <strong>
                      Competições de Robótica de Alto Nível | Sistemas Embarcados
                    </strong>
                    <span>2024 – Atualmente</span>
                  </div>
                  <p>
                    Desenvolvimento de software para robôs de competição, com foco em
                    sistemas embarcados (C/C++, STM32, ROS) e estratégias autônomas.
                  </p>
                </div>
                <div className="Resume-item">
                  <div className="Resume-row">
                    <strong>FRC Sesi Senai Megazord | Programador Principal</strong>
                    <span>2020 – 2022</span>
                  </div>
                  <p>
                    Arquitetura e programação de robôs de grande porte; participação na
                    etapa internacional em São Francisco (Califórnia).
                  </p>
                </div>
                <div className="Resume-item">
                  <div className="Resume-row">
                    <strong>FLL Sesi Heroes | Programador Principal</strong>
                    <span>2017 – 2020</span>
                  </div>
                  <p>
                    Programação de embarcados, design de sistemas mecânicos e trabalho em
                    equipe competitivo.
                  </p>
                </div>
              </section>

              <section className="Resume-section">
                <h3>Conhecimentos Técnicos & Idiomas</h3>
                <p>
                  <strong>Tecnologias:</strong> C, C++, STM32, ESP32, ROS, FreeRTOS,
                  Python, TypeScript, JavaScript, React, Node.js, FastAPI, Flask,
                  Flutter, PostgreSQL, PyTorch, TensorFlow, OpenCV, Pandas, NumPy,
                  Docker, Linux (Ubuntu), Git, GitHub Actions, Scrum/Agile.
                </p>
                <p>
                  <strong>Idiomas:</strong> Português (Nativo) | Inglês (Avançado)
                </p>
              </section>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Intro;
