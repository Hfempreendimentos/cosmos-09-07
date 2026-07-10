import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function Team() {
  const { ref, isVisible } = useScrollAnimation();

  const teamMembers = [
    { title: 'Presidente da Associação', name: 'Paulo Batajar M. Thomé', subtitle: '' },
    { title: 'Diretor Executivo CBF', name: 'José Roberto de Farias (JACÓ)', subtitle: 'Elaborador do projeto para o Cosmos' },
    { title: 'Conselho Fiscal', name: 'Robert Johnson L. Gonçalves', subtitle: '' },
  ];

  return (
    <section className="py-12 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#3f434b] mb-6">
            Nossa Equipe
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
            {teamMembers.map((member, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-2xl">
                <h4 className="text-sm font-semibold text-[#a50d1b] mb-2 uppercase tracking-wide">
                  {member.title}
                </h4>
                <p className="text-xl font-bold text-[#3f434b]">
                  {member.name}
                </p>
                {member.subtitle && (
                  <p className="text-sm text-gray-500 mt-1">{member.subtitle}</p>
                )}
              </div>
            ))}
          </div>

          <div className="relative h-64 md:h-96">
            <div className="absolute inset-0 bg-[#a50d1b] rounded-3xl transform rotate-3" />
            <img
              src="https://i.ibb.co/tTtxB4dk/Projeto-jovem-gol.webp"
              alt="Projeto Jovem Gol"
              className="relative rounded-3xl shadow-2xl object-cover w-full h-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
