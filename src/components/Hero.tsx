import { ArrowRight } from 'lucide-react';

export default function Hero() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://i.ibb.co/K4TJWmG/Chat-GPT-Image-30-de-jan-de-2026-15-43-04.webp)',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/50" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center text-white">
        <div className="animate-fade-in-up mt-16 md:mt-0">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight tracking-tight">
            Transformando vidas através do esporte
          </h1>
          <p className="text-xl md:text-2xl mb-12 font-light max-w-3xl mx-auto opacity-95">
            Futebol como ferramenta de inclusão, disciplina e esperança para crianças e adolescentes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={() => scrollToSection('about')}
              className="group px-8 py-4 bg-white text-[#a50d1b] rounded-full font-semibold text-lg hover:bg-opacity-95 transition-all duration-300 flex items-center gap-2 hover:gap-4 shadow-lg hover:shadow-xl"
            >
              Conheça o Projeto
              <ArrowRight className="w-5 h-5 transition-all duration-300" />
            </button>
            <button
              onClick={() => scrollToSection('cta')}
              className="group px-8 py-4 bg-transparent border-2 border-white text-white rounded-full font-semibold text-lg hover:bg-white hover:text-[#a50d1b] transition-all duration-300 flex items-center gap-2 hover:gap-4 shadow-lg"
            >
              Faça Parte da Mudança
              <ArrowRight className="w-5 h-5 transition-all duration-300" />
            </button>
          </div>
        </div>
      </div>

      <div className="hidden md:flex absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-white rounded-full animate-scroll" />
        </div>
      </div>
    </section>
  );
}
