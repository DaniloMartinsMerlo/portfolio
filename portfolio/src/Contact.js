import { useState } from 'react';
import logo from './assets/logo.svg';
import './style/Contact.css';

const CONTACT_CHANNELS = [
  {
    id: 'linkedin',
    title: 'LinkedIn',
    handle: 'in/danilo-martins-merlo-381b76228',
    description: 'Conecte-se comigo para oportunidades, projetos e networking profissional.',
    url: 'https://www.linkedin.com/in/danilo-martins-merlo-381b76228/',
    actionLabel: 'Acessar Perfil ↗',
    badge: 'Profissional',
  },
  {
    id: 'github',
    title: 'GitHub',
    handle: 'github.com/DaniloMartinsMerlo',
    description: 'Explore meus repositórios de sistemas embarcados, full stack, robótica e IA.',
    url: 'https://github.com/DaniloMartinsMerlo',
    actionLabel: 'Ver Repositórios ↗',
    badge: 'Código & Open Source',
  },
  {
    id: 'email-inteli',
    title: 'E-mail Acadêmico / Profissional',
    handle: 'danilo.merlo@sou.inteli.edu.br',
    description: 'Canal direto do meu README do GitHub para contato rápido.',
    url: 'mailto:danilo.merlo@sou.inteli.edu.br',
    copyValue: 'danilo.merlo@sou.inteli.edu.br',
    actionLabel: 'Enviar E-mail ✉',
    badge: 'Inteli',
  },
  {
    id: 'email-personal',
    title: 'E-mail Pessoal',
    handle: 'danilommerlo@gmail.com',
    description: 'E-mail principal listado no meu currículo para recrutadores e parcerias.',
    url: 'mailto:danilommerlo@gmail.com',
    copyValue: 'danilommerlo@gmail.com',
    actionLabel: 'Enviar E-mail ✉',
    badge: 'Gmail',
  },
  {
    id: 'instagram',
    title: 'Instagram',
    handle: '@danilomm__',
    description: 'Acompanhe o dia a dia, competições de robótica e bastidores dos projetos.',
    url: 'https://www.instagram.com/danilomm__/',
    actionLabel: 'Seguir no Instagram ↗',
    badge: 'Social',
  },
  {
    id: 'phone',
    title: 'Telefone / WhatsApp',
    handle: '(11) 95605-7899',
    description: 'Contato direto para conversas rápidas, recrutamento e oportunidades.',
    url: 'https://wa.me/5511956057899',
    copyValue: '(11) 95605-7899',
    actionLabel: 'Chamar no WhatsApp ↗',
    badge: 'Direto',
  },
];

function Contact() {
  const [copiedId, setCopiedId] = useState(null);

  const handleCopy = (id, text) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2200);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section id="contato" className="Contact section-wrapper">
      <div className="section-inner">
        <div className="section-header">
          <div className="section-eyebrow">
            <span>📬 VAMOS CONVERSAR?</span>
          </div>
          <h2 className="section-title">Contato & Redes</h2>
          <p className="section-subtitle">
            Estou aberto a oportunidades de estágio em Engenharia de Software,
            Sistemas Embarcados e IA, além de parcerias e projetos de tecnologia.
          </p>
          <div className="section-underline"></div>
        </div>

        {/* Grid de Canais de Contato */}
        <div className="Contact-grid">
          {CONTACT_CHANNELS.map((item) => (
            <div key={item.id} className="Contact-card">
              <div className="Contact-card-top">
                <span className="Contact-badge">{item.badge}</span>
                {item.copyValue && (
                  <button
                    type="button"
                    className="Copy-btn"
                    onClick={() => handleCopy(item.id, item.copyValue)}
                  >
                    {copiedId === item.id ? '✓ Copiado!' : 'Copiar'}
                  </button>
                )}
              </div>

              <h3 className="Contact-card-title">{item.title}</h3>
              <div className="Contact-handle">{item.handle}</div>
              <p className="Contact-desc">{item.description}</p>

              <a
                href={item.url}
                target={item.url.startsWith('http') ? '_blank' : undefined}
                rel={
                  item.url.startsWith('http')
                    ? 'noopener noreferrer'
                    : undefined
                }
                className="Contact-action-link"
              >
                {item.actionLabel}
              </a>
            </div>
          ))}
        </div>

        {/* Rodapé */}
        <footer className="Portfolio-footer">
          <div className="Footer-brand">
            <img src={logo} alt="Logo Danilo Merlo" className="Footer-logo" />
            <div>
              <strong>Danilo Martins Merlo</strong>
              <span>
                Engenharia da Computação @ Inteli • Engenharia de Dados @ Eletromidia
              </span>
            </div>
          </div>

          <div className="Footer-right">
            <button className="Back-to-top" onClick={scrollToTop}>
              ↑ Voltar ao topo
            </button>
            <span className="Footer-copy">
              © {new Date().getFullYear()} Danilo Martins Merlo. Todos os
              direitos reservados.
            </span>
          </div>
        </footer>
      </div>
    </section>
  );
}

export default Contact;
