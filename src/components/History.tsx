import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function History() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="py-12 md:py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#3f434b] mb-6">
            Nossa História
          </h2>
          <div className="w-24 h-1 bg-[#a50d1b] mx-auto rounded-full" />
        </div>

        <div
          ref={ref}
          className={`grid md:grid-cols-2 gap-12 items-center transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="relative h-64 md:h-96">
            <div className="absolute inset-0 bg-[#a50d1b] rounded-3xl transform rotate-3" />
            <img
              src="https://i.postimg.cc/SNbxVzkL/primeiro-time.jpg"
              alt="História do COSMOS"
              className="relative rounded-3xl shadow-2xl object-cover w-full h-full"
            />
          </div>

          <div className="space-y-6">
            <p className="text-lg text-gray-700 leading-relaxed">
              A equipe do COSMOS foi a primeira da cidade a adotar o uniforme do Tricolor Paulista (S.P.F.C.). Em 1984, participou do Campeonato Municipal de Futebol Juvenil de São Luiz Gonzaga–RS, deixando sua marca na história do esporte local.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              O COSMOS foi fundado em 1983 pelos jovens desportistas <strong className="text-[#a50d1b]">Renato Marchi, Paulo Sérgio Ferri e Moacir Alves Maciel</strong>. Mesmo com idade inferior à dos demais atletas que disputavam o Torneio de Futsal Adulto no Ginásio Municipal João Belquior Loureiro, demonstraram talento, coragem e espírito esportivo. O resultado não poderia ser diferente: na primeira participação da equipe, o COSMOS sagrou-se campeão, iniciando ali uma trajetória vitoriosa.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Desde 1983, a equipe vem acumulando inúmeros títulos com crianças e jovens, conquistando posições de <strong className="text-[#a50d1b]">Campeão, Vice-Campeão e 3º lugar</strong> em competições na Região das Missões, consolidando-se como referência na formação esportiva.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Atualmente, a Associação Cosmos realiza o cadastro de crianças e jovens de 7 a 17 anos de idade, oferecendo oportunidades nas modalidades de <strong className="text-[#a50d1b]">Futsal e Futebol</strong>, incentivando o esporte, a disciplina e a formação de cidadãos através da prática esportiva.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
