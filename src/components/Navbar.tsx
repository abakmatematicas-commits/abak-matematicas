import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { WhatsAppIcon } from './Icons';

const WHATSAPP_URL = 'https://wa.me/525550687724';
const LOGO_SRC = '/assets/aistudio/p0nyNlh-_400x400_fb402b96.jpg';

const NAV_LINKS = [
  { href: '#problema', label: 'El método' },
  { href: '#niveles', label: 'Niveles' },
  { href: '#planes', label: 'Planes' },
  { href: '#ubicacion', label: 'Ubicación' },
  { href: '#contacto', label: 'Contacto' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#00D2FF]/20 bg-[#03040A]/95 shadow-lg shadow-black/60 backdrop-blur-md">
      <div className="mx-auto flex h-24 max-w-6xl items-center justify-between gap-6 px-5 sm:h-[108px] sm:px-6 lg:px-8">
        {/* Zone 1: Large, prominent official logo seamlessly blended without dark box */}
        <a
          href="#inicio"
          aria-label="A-BAK Matemáticas - Inicio"
          className="flex shrink-0 items-center transition-transform duration-200 hover:scale-[1.03]"
        >
          <img
            src={LOGO_SRC}
            alt="A-BAK Matemáticas"
            className="h-20 w-auto object-contain mix-blend-screen sm:h-24"
          />
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-7 text-sm font-semibold text-slate-200 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap py-1 underline-offset-8 transition-colors duration-200 hover:text-[#00D2FF] hover:underline hover:decoration-[#FF6E00] hover:decoration-2"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-[#FF6E00] to-[#FF8C1A] px-5 py-2.5 text-sm font-bold text-[#04060E] shadow-md shadow-[#FF6E00]/30 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#FF6E00]/50 md:inline-flex"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>Clase gratis</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#00D2FF]/30 bg-[#061233] text-slate-100 transition-colors hover:border-[#00D2FF] hover:text-white md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <nav
          aria-label="Navegación móvil"
          className="border-t border-[#00D2FF]/20 bg-[#061233] px-5 py-4 shadow-xl md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-medium text-slate-100 transition-colors hover:bg-[#0B173D] hover:text-[#00D2FF]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FF6E00] to-[#FF8C1A] px-4 py-2.5 text-sm font-bold text-[#04060E] shadow-md shadow-[#FF6E00]/30 transition-all hover:shadow-lg hover:shadow-[#FF6E00]/50"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Clase muestra gratis</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
