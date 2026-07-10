import { Mail, MapPin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#3f434b] text-white">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <img
              src="https://i.ibb.co/vCysG7dp/logo-nova-comprimida.webp"
              alt="Cosmos Desportivos Missões"
              className="h-16 w-auto mb-4"
            />
            <p className="text-gray-300 leading-relaxed mb-4">
              Transformando vidas através do esporte
            </p>
            <div className="inline-block bg-[#a50d1b] text-white px-4 py-2 rounded-full text-sm font-semibold">
              Projeto sem fins lucrativos
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Navegação</h3>
            <ul className="space-y-2">
              {[
                { label: 'Início', id: 'hero' },
                { label: 'Quem Somos', id: 'about' },
                { label: 'Blog', id: 'blog' },
                { label: 'Nosso Impacto', id: 'impact' },
                { label: 'Galeria', id: 'gallery' },
                { label: 'Contato', id: 'cta' },
              ].map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => {
                      if (window.location.pathname !== '/') {
                        window.location.href = `/#${item.id}`;
                      } else {
                        document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Contato</h3>
            <div className="space-y-4">
              <a
                href="mailto:Batajar@gmail.com"
                className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors"
              >
                <Mail className="w-5 h-5" />
                Batajar@gmail.com
              </a>
              <div className="flex items-start gap-3 text-gray-300">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-1" />
                <span>Rua São João, 891, Centro, São Luiz Gonzaga, RS</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-600 pt-8 text-center text-gray-400">
          <p>
            &copy; {currentYear} Associação Cosmos Desportivos Missões. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
