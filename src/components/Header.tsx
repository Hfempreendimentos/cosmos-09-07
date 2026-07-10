import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    if (window.location.pathname !== '/') {
      window.location.href = `/#${id}`;
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-lg py-3' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src="https://i.ibb.co/vCysG7dp/logo-nova-comprimida.webp"
            alt="Cosmos Desportivos Missões"
            className="h-12 md:h-16 w-auto object-contain transition-all duration-300"
          />
        </div>

        <nav className="hidden md:flex items-center gap-8">
          {[
            { label: 'Início', id: 'hero' },
            { label: 'Quem Somos', id: 'about' },
            { label: 'Blog', id: 'blog' },
            { label: 'Impacto', id: 'impact' },
            { label: 'Galeria', id: 'gallery' },
            { label: 'Contato', id: 'cta' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`font-medium transition-colors duration-300 ${
                isScrolled ? 'text-[#3f434b] hover:text-[#a50d1b]' : 'text-white hover:text-gray-200'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className={`md:hidden ${isScrolled ? 'text-[#3f434b]' : 'text-white'}`}
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-white shadow-lg">
          <nav className="flex flex-col py-4">
            {[
              { label: 'Início', id: 'hero' },
              { label: 'Quem Somos', id: 'about' },
              { label: 'Blog', id: 'blog' },
              { label: 'Impacto', id: 'impact' },
              { label: 'Galeria', id: 'gallery' },
              { label: 'Contato', id: 'cta' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="px-6 py-3 text-left text-[#3f434b] hover:bg-gray-100 hover:text-[#a50d1b] transition-colors"
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
