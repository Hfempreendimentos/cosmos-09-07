import { Users, Shield, TrendingUp } from 'lucide-react';

export default function Justification() {
  return (
    <section className="py-12 md:py-24 bg-gradient-to-br from-[#3f0003] to-[#a50d1b] text-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Por Que Existimos
          </h2>
          <div className="w-24 h-1 bg-white mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="text-center">
            <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
              <Users className="w-8 h-8" />
            </div>
            <h3 className="text-3xl font-bold mb-2">85-100</h3>
            <p className="text-white/90">Crianças Atendidas</p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
              <Shield className="w-8 h-8" />
            </div>
            <h3 className="text-3xl font-bold mb-2">100%</h3>
            <p className="text-white/90">Sem Fins Lucrativos</p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
              <TrendingUp className="w-8 h-8" />
            </div>
            <h3 className="text-3xl font-bold mb-2">365</h3>
            <p className="text-white/90">Dias de Transformação</p>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 md:p-12">
          <p className="text-lg md:text-xl leading-relaxed text-center">
            O projeto atende, em média, de <strong>85 a 100 crianças e adolescentes</strong>, sendo <strong>90%</strong> delas de comunidades carentes e em situação de vulnerabilidade social. As atividades esportivas acontecem no <strong>contraturno escolar</strong>, afastando os jovens de situações de risco e oferecendo uma orientação segura para o desenvolvimento do caráter, da autoestima e da cidadania.
          </p>
        </div>
      </div>
    </section>
  );
}
