import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function About() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="about" className="py-12 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#3f434b] mb-6">
            Quem Somos
          </h2>
          <div className="w-24 h-1 bg-[#a50d1b] mx-auto rounded-full" />
        </div>

        <div
          ref={ref}
          className={`grid md:grid-cols-2 gap-12 items-center transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="space-y-6">
            <p className="text-lg text-gray-700 leading-relaxed">
              A <strong className="text-[#a50d1b]">Associação Cosmos Desportivos Missões</strong> busca mudar a realidade de jovens, oferecendo oportunidades de crescimento, inclusão e descoberta de talentos por meio do futebol e futsal, atendendo principalmente crianças de comunidades carentes.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Acreditamos que o esporte é uma poderosa ferramenta de transformação social, promovendo valores como <strong className="text-[#a50d1b]">disciplina, respeito, superação e trabalho em equipe</strong>.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              <strong className="text-[#a50d1b]">Paulo Batajar Monteiro</strong> e <strong className="text-[#a50d1b]">José Roberto de Farias (Jacó)</strong> foram os responsáveis por elaborar formas de fortalecer o Projeto Jovem Gol.
            </p>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-[#a50d1b] rounded-3xl transform rotate-3" />
            <img
              src="https://i.ibb.co/4rTBkd0/3.jpg"
              alt="Crianças jogando futebol"
              className="relative rounded-3xl shadow-2xl object-cover w-full h-96"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
