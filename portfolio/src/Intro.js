import { useState, useEffect } from 'react';
import arrow_icon from './assets/Chevron_Right_Duo.svg';
import download_icon from './assets/Download.svg';
import { useLanguage } from './LanguageContext';
import './style/Intro.css';

function Intro() {
  const { language } = useLanguage();
  const roles =
    language === 'pt'
      ? [
          'Engenheiro de Dados @ Eletromidia',
          'Estudante de Engenharia da Computação @ Inteli',
          'Desenvolvedor Full Stack, Sistemas Embarcados & IA',
          'Competidor de Competições de Robótica de Alto Nível',
        ]
      : [
          'Data Engineer @ Eletromidia',
          'Computer Engineering Student @ Inteli',
          'Full-Stack, Embedded Systems & AI Developer',
          'High-Level Robotics Competition Competitor',
        ];
  const [roleIndex, setRoleIndex] = useState(0);
  const [showResumeModal, setShowResumeModal] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3200);
    return () => clearInterval(interval);
  }, [language, roles.length]);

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
            <span>
              {language === 'pt'
                ? 'São Paulo, SP • Computação, robótica e IA'
                : 'São Paulo, Brazil • Computing, robotics & AI'}
            </span>
          </div>

          <p className="Intro-eyebrow">
            {language === 'pt'
              ? 'DANILO MARTINS MERLO // PORTFÓLIO'
              : 'DANILO MARTINS MERLO // PORTFOLIO'}
          </p>

          <h1 className="Intro-title">
            {language === 'pt' ? (
              <>
                Do <span className="gradient-text">Firmware em Tempo Real</span> a{' '}
                <span className="gradient-text-cyan">Sistemas Full Stack & IA</span>
              </>
            ) : (
              <>
                From <span className="gradient-text">Real-Time Firmware</span> to{' '}
                <span className="gradient-text-cyan">Full-Stack Systems & AI</span>
              </>
            )}
          </h1>

          <div className="Intro-role-switcher" aria-live="polite">
            <span className="role-prompt">&gt;</span>
            <span key={roleIndex} className="role-text">
              {roles[roleIndex]}
            </span>
          </div>

          <p className="Intro-description">
            {language === 'pt' ? (
              <>
                Trabalho entre software, hardware e dados para resolver problemas reais.
              </>
            ) : (
              <>
                I work across software, hardware, and data to solve real-world problems.
              </>
            )}
          </p>

          <div className="Intro-buttons">
            <button className="btn-primary" onClick={() => scrollTo('projetos')}>
              <span>{language === 'pt' ? 'Ver Projetos' : 'View Projects'}</span>
              <img src={arrow_icon} className="arrow-icon" alt="" />
            </button>

            <button className="btn-secondary" onClick={() => scrollTo('contato')}>
              {language === 'pt' ? 'Entrar em Contato' : 'Get in Touch'}
            </button>

            <button
              className="btn-outline"
              onClick={() => setShowResumeModal(true)}
            >
              <span>{language === 'pt' ? 'Currículo (CV)' : 'Resume (CV)'}</span>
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
                  <span className="yaml-key">{language === 'pt' ? 'nome:' : 'name:'}</span>{' '}
                  <span className="yaml-str">"Danilo Martins Merlo"</span>
                  {'\n'}
                  <span className="yaml-key">{language === 'pt' ? 'localizacao:' : 'location:'}</span>{' '}
                  <span className="yaml-str">
                    {language === 'pt' ? '"São Paulo, SP - Brasil 🇧🇷"' : '"São Paulo, Brazil 🇧🇷"'}
                  </span>
                  {'\n'}
                  <span className="yaml-key">{language === 'pt' ? 'formacao:' : 'education:'}</span>{' '}
                  <span className="yaml-str">
                    {language === 'pt'
                      ? '"Eng. Computação @ Inteli (2024-2027)"'
                      : '"Computer Engineering @ Inteli (2024-2027)"'}
                  </span>
                  {'\n'}
                  <span className="yaml-key">{language === 'pt' ? 'experiencia:' : 'experience:'}</span>{' '}
                  <span className="yaml-str">
                    {language === 'pt'
                      ? '"Eletromidia"'
                      : '"Eletromidia"'}
                  </span>
                  {'\n'}
                  <span className="yaml-key">{language === 'pt' ? 'areas_de_foco:' : 'focus_areas:'}</span>
                  {'\n  - '}
                  <span className="yaml-cyan">
                    {language === 'pt'
                      ? '"Firmware & Robótica"'
                      : '"Firmware & Robotics"'}
                  </span>
                  {'\n  - '}
                  <span className="yaml-cyan">
                    {language === 'pt'
                      ? '"Plataformas de Dados"'
                      : '"Data Platforms"'}
                  </span>
                  {'\n  - '}
                  <span className="yaml-cyan">
                    {language === 'pt'
                      ? '"IA & Visão Computacional"'
                      : '"AI & Computer Vision"'}
                  </span>
                </code>
              </pre>
            </div>
          </div>

          <div className="Intro-stats-grid">
            <div className="Stat-box">
              <span className="Stat-value">8+</span>
              <span className="Stat-label">
                {language === 'pt' ? 'Projetos Reais com Empresas' : 'Real-World Company Projects'}
              </span>
            </div>
            <div className="Stat-box">
              <span className="Stat-value">{language === 'pt' ? '10+ anos' : '10+ years'}</span>
              <span className="Stat-label">
                {language === 'pt'
                  ? 'Competições de Robótica de Alto Nível'
                  : 'High-Level Robotics Competitions'}
              </span>
            </div>
            <div className="Stat-box">
              <span className="Stat-value">25+</span>
              <span className="Stat-label">
                {language === 'pt' ? 'Tecnologias de Firmware à Nuvem' : 'Technologies from Firmware to Cloud'}
              </span>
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
                <strong>
                  {language === 'pt'
                    ? 'Currículo — Danilo Martins Merlo'
                    : 'Resume — Danilo Martins Merlo'}
                </strong>
                <span className="Resume-modal-sub">
                  {language === 'pt'
                    ? 'Visualização pronta para impressão / salvar em PDF'
                    : 'Print-ready preview / save as PDF'}
                </span>
              </div>
              <div className="Resume-modal-actions">
                <button className="btn-print" onClick={handlePrintResume}>
                  {language === 'pt' ? '🖨️ Imprimir / Salvar PDF' : '🖨️ Print / Save PDF'}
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
                <h3>{language === 'pt' ? 'Objetivo' : 'Summary'}</h3>
                <p>
                  {language === 'pt'
                    ? 'Estudante de Engenharia da Computação com experiência em desenvolvimento de software, sistemas embarcados, inteligência artificial e engenharia de dados. Interesse em criar produtos digitais e soluções que gerem impacto mensurável.'
                    : 'Computer Engineering student with experience in software development, embedded systems, artificial intelligence, and data engineering. Interested in building digital products and solutions with measurable impact.'}
                </p>
              </section>

              <section className="Resume-section">
                <h3>{language === 'pt' ? 'Formação' : 'Education'}</h3>
                <div className="Resume-row">
                  <strong>
                    {language === 'pt'
                      ? 'Inteli - Instituto de Tecnologia e Liderança — Engenharia da Computação'
                      : 'Inteli - Institute of Technology and Leadership — Computer Engineering'}
                  </strong>
                  <span>2024 – 2027</span>
                </div>
                <p>
                  {language === 'pt'
                    ? 'Formação baseada em PBL (Project-Based Learning), com desafios reais propostos por empresas e foco em engenharia de software, sistemas embarcados, dados e IA.'
                    : 'A project-based learning program built around real-world industry challenges, with a focus on software engineering, embedded systems, data, and AI.'}
                </p>
              </section>

              <section className="Resume-section">
                <h3>{language === 'pt' ? 'Experiência Profissional' : 'Experience'}</h3>
                <div className="Resume-item">
                  <div className="Resume-row">
                    <strong>
                      {language === 'pt'
                        ? 'Eletromidia — Engenheiro de Dados'
                        : 'Eletromidia — Data Engineer'}
                    </strong>
                    <span>{language === 'pt' ? '2026 – Atualmente' : '2026 – Present'}</span>
                  </div>
                  <p>
                    {language === 'pt'
                      ? 'Criação de plataformas para ingestão, tratamento e análise de dados, com pipelines ETL, modelagem de Data Warehouse e integração de fontes.'
                      : 'Building platforms for data ingestion, processing, and analytics, including ETL pipelines, data warehouse modeling, and source integration.'}
                  </p>
                </div>
                <div className="Resume-item">
                  <div className="Resume-row">
                    <strong>
                      {language === 'pt'
                        ? 'BTG Pactual — Estagiário de Férias de Engenharia de Software'
                        : 'BTG Pactual — Software Engineering Vacation Intern'}
                    </strong>
                    <span>Jan 2026</span>
                  </div>
                  <p>
                    {language === 'pt'
                      ? 'Na área de Funds, implementei um sistema de logs para rastrear alterações em sistemas internos, ampliando a auditabilidade e o controle das modificações.'
                      : 'In the Funds team, I implemented a logging system to track changes in internal systems, improving auditability and control over modifications.'}
                  </p>
                </div>
              </section>

              <section className="Resume-section">
                <h3>{language === 'pt' ? 'Projetos em Destaque' : 'Selected Projects'}</h3>
                <div className="Resume-item">
                  <div className="Resume-row">
                    <strong>
                      xVision — {language === 'pt' ? 'Visão Computacional na Borda para a Footstats' : 'Edge Computer Vision for Footstats'}
                    </strong>
                    <span>
                      {language === 'pt' ? 'Ago 2026 – Out 2026' : 'Aug 2026 – Oct 2026'}
                    </span>
                  </div>
                  <p>
                    {language === 'pt'
                      ? 'Pipeline de Edge AI e plataforma web para extrair eventos e métricas de finalizações em jogos de futebol.'
                      : 'An Edge AI pipeline and web platform that extract events and shot metrics from football matches.'}
                  </p>
                </div>
                <div className="Resume-item">
                  <div className="Resume-row">
                    <strong>
                      Jaguaru — {language === 'pt' ? 'Gestão de Transporte Público (Guarujá)' : 'Public Transit Management (Guarujá)'}
                    </strong>
                    <span>
                      {language === 'pt' ? 'Abr 2026 – Jun 2026' : 'Apr 2026 – Jun 2026'}
                    </span>
                  </div>
                  <p>
                    {language === 'pt'
                      ? 'Aplicativo móvel, painel administrativo e microsserviços para solicitação e validação de benefícios de transporte público.'
                      : 'A mobile app, administrative dashboard, and microservices for public transit benefit applications and verification.'}
                  </p>
                </div>
                <div className="Resume-item">
                  <div className="Resume-row">
                    <strong>
                      Loci — {language === 'pt' ? 'Plataforma de Inteligência de Dados para a Eletromidia' : 'Data Intelligence Platform for Eletromidia'}
                    </strong>
                    <span>
                      {language === 'pt' ? 'Fev 2026 – Abr 2026' : 'Feb 2026 – Apr 2026'}
                    </span>
                  </div>
                  <p>
                    {language === 'pt'
                      ? 'Plataforma para integrar dados de campanhas, consolidar métricas e explorar resultados em dashboards geoespaciais.'
                      : 'A platform that integrates campaign data, consolidates metrics, and explores results through geospatial dashboards.'}
                  </p>
                </div>
                <div className="Resume-item">
                  <div className="Resume-row">
                    <strong>
                      FissurAI — {language === 'pt' ? 'Análise de Imagens para o IPT' : 'Image Analysis for IPT'}
                    </strong>
                    <span>
                      {language === 'pt' ? 'Abr 2025 – Jun 2025' : 'Apr 2025 – Jun 2025'}
                    </span>
                  </div>
                  <p>
                    {language === 'pt'
                      ? 'Aplicação web que automatiza a identificação de fissuras em edificações a partir de imagens de drones.'
                      : 'A web application that automates the detection of building cracks in drone imagery.'}
                  </p>
                </div>
                <div className="Resume-item">
                  <div className="Resume-row">
                    <strong>
                      Prescript — {language === 'pt' ? 'Automação Robótica para o HC da Unicamp' : 'Robotic Automation for Unicamp Hospital'}
                    </strong>
                    <span>
                      {language === 'pt' ? 'Fev 2025 – Abr 2025' : 'Feb 2025 – Apr 2025'}
                    </span>
                  </div>
                  <p>
                    {language === 'pt'
                      ? 'Interface web integrada a um braço robótico para automatizar a separação de medicamentos e a montagem de fitas hospitalares.'
                      : 'A web interface integrated with a robotic arm to automate medication collection and hospital dose packaging.'}
                  </p>
                </div>
              </section>

              <section className="Resume-section">
                <h3>{language === 'pt' ? 'Atividades Extracurriculares' : 'Activities'}</h3>
                <div className="Resume-item">
                  <div className="Resume-row">
                    <strong>
                      {language === 'pt'
                        ? 'Thunderatz | Competições de Robótica'
                        : 'Thunderatz | Robotics Competitions'}
                    </strong>
                    <span>
                      {language === 'pt' ? '2024 – Atualmente' : '2024 – Present'}
                    </span>
                  </div>
                  <p>
                    {language === 'pt'
                      ? 'Participação em competições de robótica pela Thunderatz, contribuindo com software e sistemas embarcados para robôs de alto desempenho.'
                      : 'Competing in robotics events with Thunderatz, contributing software and embedded systems for high-performance robots.'}
                  </p>
                </div>
                <div className="Resume-item">
                  <div className="Resume-row">
                    <strong>
                      {language === 'pt'
                        ? 'FRC Sesi Senai Megazord | Programador Principal'
                        : 'FRC Sesi Senai Megazord | Lead Programmer'}
                    </strong>
                    <span>2020 – 2022</span>
                  </div>
                  <p>
                    {language === 'pt'
                      ? 'Arquitetura e programação de robôs de grande porte; participação na etapa internacional em São Francisco, Califórnia.'
                      : 'Designed and programmed large-scale competition robots; competed internationally in San Francisco, California.'}
                  </p>
                </div>
                <div className="Resume-item">
                  <div className="Resume-row">
                    <strong>
                      {language === 'pt'
                        ? 'FLL Sesi Heroes | Programador Principal'
                        : 'FLL Sesi Heroes | Lead Programmer'}
                    </strong>
                    <span>2017 – 2020</span>
                  </div>
                  <p>
                    {language === 'pt'
                      ? 'Programação de sistemas embarcados, design mecânico e trabalho em equipe em ambiente competitivo.'
                      : 'Embedded programming, mechanical design, and teamwork in a competitive setting.'}
                  </p>
                </div>
              </section>

              <section className="Resume-section">
                <h3>{language === 'pt' ? 'Conhecimentos Técnicos & Idiomas' : 'Technical Skills & Languages'}</h3>
                <p>
                  <strong>{language === 'pt' ? 'Tecnologias:' : 'Technologies:'}</strong> C, C++, STM32, ESP32, ROS, FreeRTOS,
                  Python, TypeScript, JavaScript, React, Node.js, FastAPI, Flask,
                  Flutter, PostgreSQL, PyTorch, TensorFlow, OpenCV, Pandas, NumPy,
                  Docker, Linux (Ubuntu), Git, GitHub Actions, Scrum/Agile.
                </p>
                <p>
                  <strong>{language === 'pt' ? 'Idiomas:' : 'Languages:'}</strong>{' '}
                  {language === 'pt'
                    ? 'Português (Nativo) | Inglês (Avançado)'
                    : 'Portuguese (Native) | English (Advanced)'}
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
