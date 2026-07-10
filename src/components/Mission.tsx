import { Target, Users, BookOpen, HandHeart } from 'lucide-react';

export default function Mission() {
  return (
    <section className="py-12 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#3f434b] mb-6">
            Juntos Inspiramos a Mudança
          </h2>
          <div className="w-24 h-1 bg-[#a50d1b] mx-auto rounded-full" />
        </div>

        <div className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 md:p-12 shadow-xl mb-12">
          <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-8 text-center">
            Atendimento direto para <strong className="text-[#a50d1b]">85 crianças e adolescentes</strong> e impacto indireto em suas famílias, por meio de ações sociais, acompanhamento e visitas comunitárias.
          </p>
          <p className="text-lg md:text-xl text-gray-700 leading-relaxed text-center">
            Nosso compromisso vai além do esporte: buscamos incentivar a participação ativa em projetos sociais e educacionais, promovendo <strong className="text-[#a50d1b]">conhecimento, cidadania e coletividade</strong>.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Target, label: 'Objetivos Claros', value: 'Metas definidas para cada criança' },
            { icon: Users, label: 'Comunidade', value: 'Engajamento com famílias' },
            { icon: BookOpen, label: 'Educação', value: 'Apoio escolar integrado' },
            { icon: HandHeart, label: 'Solidariedade', value: 'Ações sociais contínuas' },
          ].map((item, index) => (
            <div
              key={index}
              className="text-center p-6 rounded-2xl bg-gray-50 hover:bg-gradient-to-br hover:from-[#a50d1b] hover:to-[#3f0003] hover:text-white transition-all duration-300 group"
            >
              <item.icon className="w-12 h-12 mx-auto mb-4 text-[#a50d1b] group-hover:text-white transition-colors" />
              <h4 className="font-bold text-lg mb-2">{item.label}</h4>
              <p className="text-sm opacity-80">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
