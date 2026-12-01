import { useState } from 'react';
import logo from './assets/logo.svg';
import { useLanguage } from './LanguageContext';
import './style/Contact.css';

const CONTACT_CHANNELS = [
  {
    id: 'linkedin',
    title: { pt: 'LinkedIn', en: 'LinkedIn' },
    handle: 'in/danilo-martins-merlo-381b76228',
    url: 'https://www.linkedin.com/in/danilo-martins-merlo-381b76228/',
    actionLabel: { pt: 'Acessar Perfil ↗', en: 'View Profile ↗' },
    badge: { pt: 'Profissional', en: 'Professional' },
  },
  {
    id: 'github',
    title: { pt: 'GitHub', en: 'GitHub' },
    handle: 'github.com/DaniloMartinsMerlo',
    url: 'https://github.com/DaniloMartinsMerlo',
    actionLabel: { pt: 'Ver Repositórios ↗', en: 'View Repositories ↗' },
    badge: { pt: 'Código & Open Source', en: 'Code & Open Source' },
  },
  {
    id: 'email-inteli',
    title: { pt: 'E-mail Acadêmico / Profissional', en: 'Academic / Professional Email' },
    handle: 'danilo.merlo@sou.inteli.edu.br',
    url: 'mailto:danilo.merlo@sou.inteli.edu.br',
    copyValue: 'danilo.merlo@sou.inteli.edu.br',
    actionLabel: { pt: 'Enviar E-mail ✉', en: 'Send Email ✉' },
    badge: { pt: 'Inteli', en: 'Inteli' },
  },
  {
    id: 'email-personal',
    title: { pt: 'E-mail Pessoal', en: 'Personal Email' },
    handle: 'danilommerlo@gmail.com',
    url: 'mailto:danilommerlo@gmail.com',
    copyValue: 'danilommerlo@gmail.com',
    actionLabel: { pt: 'Enviar E-mail ✉', en: 'Send Email ✉' },
    badge: { pt: 'Gmail', en: 'Gmail' },
  },
  {
    id: 'instagram',
    title: { pt: 'Instagram', en: 'Instagram' },
    handle: '@danilomm__',
    url: 'https://www.instagram.com/danilomm__/',
    actionLabel: { pt: 'Seguir no Instagram ↗', en: 'Follow on Instagram ↗' },
    badge: { pt: 'Social', en: 'Social' },
  },
  {
    id: 'phone',
    title: { pt: 'Telefone / WhatsApp', en: 'Phone / WhatsApp' },
    handle: '(11) 95605-7899',
    url: 'https://wa.me/5511956057899',
    copyValue: '(11) 95605-7899',
    actionLabel: { pt: 'Chamar no WhatsApp ↗', en: 'Message on WhatsApp ↗' },
    badge: { pt: 'Direto', en: 'Direct' },
  },
];

function Contact() {
  const { language } = useLanguage();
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
            <span>{language === 'pt' ? '📬 VAMOS CONVERSAR?' : '📬 LET’S TALK'}</span>
          </div>
          <h2 className="section-title">
            {language === 'pt' ? 'Contato & Redes' : 'Contact & Socials'}
          </h2>
          <p className="section-subtitle">
            {language === 'pt'
              ? 'Entre em contato para conversar sobre tecnologia, projetos e oportunidades.'
              : 'Get in touch to discuss technology, projects, and opportunities.'}
          </p>
          <div className="section-underline"></div>
        </div>

        {/* Grid de Canais de Contato */}
        <div className="Contact-grid">
          {CONTACT_CHANNELS.map((item) => (
            <div key={item.id} className="Contact-card">
              <div className="Contact-card-top">
                <span className="Contact-badge">{item.badge[language]}</span>
                {item.copyValue && (
                  <button
                    type="button"
                    className="Copy-btn"
                    onClick={() => handleCopy(item.id, item.copyValue)}
                  >
                    {copiedId === item.id
                      ? language === 'pt'
                        ? '✓ Copiado!'
                        : '✓ Copied!'
                      : language === 'pt'
                        ? 'Copiar'
                        : 'Copy'}
                  </button>
                )}
              </div>

              <h3 className="Contact-card-title">{item.title[language]}</h3>
              <div className="Contact-handle">{item.handle}</div>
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
                {item.actionLabel[language]}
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
                {language === 'pt'
                  ? 'Engenharia da Computação @ Inteli • Engenharia de Dados @ Eletromidia'
                  : 'Computer Engineering @ Inteli • Data Engineering @ Eletromidia'}
              </span>
            </div>
          </div>

          <div className="Footer-right">
            <button className="Back-to-top" onClick={scrollToTop}>
              {language === 'pt' ? '↑ Voltar ao topo' : '↑ Back to top'}
            </button>
            <span className="Footer-copy">
              © {new Date().getFullYear()} Danilo Martins Merlo.{' '}
              {language === 'pt' ? 'Todos os direitos reservados.' : 'All rights reserved.'}
            </span>
          </div>
        </footer>
      </div>
    </section>
  );
}

export default Contact;
