import { Trophy, Heart, Sprout, ShieldCheck } from 'lucide-react';

export default function ImpactCards() {
  const impacts = [
    {
      icon: Trophy,
      title: 'Esporte e Disciplina',
      description: 'Desenvolvimento físico e emocional por meio do futebol.',
      color: 'from-[#a50d1b] to-[#3f0003]',
    },
    {
      icon: Heart,
      title: 'Inclusão Social',
      description: 'Oportunidades iguais para crianças da periferia.',
      color: 'from-[#3f0003] to-[#a50d1b]',
    },
    {
      icon: Sprout,
      title: 'Formação de Caráter',
      description: 'Valores para a vida dentro e fora de campo.',
      color: 'from-[#a50d1b] to-[#3f434b]',
    },
    {
      icon: ShieldCheck,
      title: 'Ambiente Seguro',
      description: 'Atividades supervisionadas no contraturno escolar.',
      color: 'from-[#3f434b] to-[#3f0003]',
    },
  ];

  return (
    <section id="impact" className="py-12 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#3f434b] mb-6">
            Nosso Impacto
          </h2>
          <div className="w-24 h-1 bg-[#a50d1b] mx-auto rounded-full mb-4" />
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Transformando realidades através de quatro pilares fundamentais
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {impacts.map((impact, index) => (
            <div
              key={index}
              className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${impact.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <impact.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#3f434b] mb-3">
                {impact.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {impact.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
