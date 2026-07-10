import { Heart } from 'lucide-react';

export default function CTA() {
  const handleWhatsAppContact = () => {
    const message = encodeURIComponent('Olá, gostaria de entrar em contato com a Associação Cosmos Desportivos Missões.');
    window.open(`https://wa.me/5555996878669?text=${message}`, '_blank');
  };

  const handleWhatsAppSupport = () => {
    const message = encodeURIComponent('Olá, gostaria de apoiar o projeto Cosmos Desportivos Missões.');
    window.open(`https://wa.me/5555996878669?text=${message}`, '_blank');
  };

  return (
    <section id="cta" className="py-12 md:py-24 bg-gradient-to-br from-[#a50d1b] to-[#3f0003] text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-white rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
          Faça parte dessa transformação
        </h2>
        <p className="text-xl md:text-2xl mb-12 font-light opacity-95">
          Juntos podemos mudar histórias e construir futuros mais promissores
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <button
            onClick={handleWhatsAppContact}
            className="group px-8 py-4 bg-white text-[#a50d1b] rounded-full font-semibold text-lg hover:bg-opacity-95 transition-all duration-300 flex items-center gap-3 hover:gap-4 shadow-xl hover:shadow-2xl"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004c-1.577 0-3.084.469-4.37 1.353l-.313.179L3.733 5.368l.951 3.095.192.31c-.243 1.301.066 2.72.923 3.851 1.11 1.511 3.01 2.835 5.807 2.835 1.532 0 2.96-.39 4.159-1.13l.307-.178 3.16.988-.987-3.085-.196-.303c.67-1.19 1.05-2.566 1.05-4.02 0-4.572-3.732-8.289-8.323-8.289zM12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0z" />
            </svg>
            Entrar em Contato
          </button>

          <button
            onClick={handleWhatsAppSupport}
            className="group px-8 py-4 bg-transparent border-2 border-white text-white rounded-full font-semibold text-lg hover:bg-white hover:text-[#a50d1b] transition-all duration-300 flex items-center gap-3 hover:gap-4 shadow-xl"
          >
            <Heart className="w-5 h-5" />
            Apoiar o Projeto
          </button>
        </div>

        <div className="mt-16 pt-8 border-t border-white/20">
          <p className="text-lg opacity-90">
            Toda contribuição, por menor que seja, faz a diferença na vida de uma criança.
          </p>
        </div>
      </div>
    </section>
  );
}
