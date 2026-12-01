import { fireEvent, render, screen } from '@testing-library/react';
import Header from '../Header';
import { LanguageProvider } from '../LanguageContext';
import Projects from '../Projects';
import About from '../About';

beforeEach(() => {
  window.localStorage.clear();
});

test('switches the site language and remembers the selection', () => {
  const { unmount } = render(
    <LanguageProvider>
      <>
        <Header />
        <Projects />
        <About />
      </>
    </LanguageProvider>
  );

  expect(screen.getByText(/Meu foco é criar plataformas/)).toBeInTheDocument();

  fireEvent.click(
    screen.getByRole('button', { name: 'Switch language to English' })
  );

  expect(
    screen.getByRole('button', { name: 'Mudar idioma para português' })
  ).toBeInTheDocument();
  expect(screen.getByText('Featured Projects')).toBeInTheDocument();
  expect(screen.getByText(/My focus is building platforms/)).toBeInTheDocument();
  expect(document.querySelector('.Button-container')).toHaveTextContent('Home');
  expect(document.documentElement.lang).toBe('en');

  unmount();
  render(
    <LanguageProvider>
      <Header />
    </LanguageProvider>
  );

  expect(
    screen.getByRole('button', { name: 'Mudar idioma para português' })
  ).toBeInTheDocument();
});
