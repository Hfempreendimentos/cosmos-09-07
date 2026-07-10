import { useParams, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { ArrowLeft, Calendar, MapPin, Trophy, Users, Clock, Award, DollarSign, Phone, Star } from 'lucide-react';
import { blogPosts } from '../data/blogPosts';
import { historicalPosts } from '../data/historicalContent';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function BlogPost() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const post = blogPosts.find(p => p.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!post) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="max-w-4xl mx-auto px-6 py-24 text-center">
          <h1 className="text-4xl font-bold text-[#3f434b] mb-6">Post não encontrado</h1>
          <button
            onClick={() => navigate('/')}
            className="text-[#a50d1b] hover:underline"
          >
            Voltar para página inicial
          </button>
        </div>
        <Footer />
      </div>
    );
  }

  const handleWhatsAppRegistration = (phone: string) => {
    const cleanPhone = phone.replace(/\D/g, '');
    const message = encodeURIComponent(`Olá! Gostaria de inscrever minha equipe na ${post.title}`);
    window.open(`https://wa.me/${cleanPhone}?text=${message}`, '_blank');
  };

  const historicalContent = historicalPosts[slug || ''];
  const isHistoricalPost = post?.category === 'História';

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <article className="pt-24 pb-12">
        <div className="max-w-5xl mx-auto px-6">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-[#a50d1b] hover:text-[#3f0003] transition-colors mb-8 group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            Voltar para o início
          </button>

          <div className="mb-8">
            <span className="bg-[#a50d1b] text-white px-4 py-2 rounded-full text-sm font-semibold">
              {post.category}
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-[#3f434b] mb-6 leading-tight">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-gray-600 mb-8">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-[#a50d1b]" />
              {new Date(post.date).toLocaleDateString('pt-BR', {
                day: '2-digit',
                month: 'long',
                year: 'numeric',
              })}
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-[#a50d1b]" />
              São Luiz Gonzaga, RS
            </div>
          </div>

          <div className="rounded-3xl overflow-hidden mb-12 shadow-2xl">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-auto object-contain"
            />
          </div>

          <div className="prose prose-lg max-w-none mb-12">
            <p className="text-xl text-gray-700 leading-relaxed mb-8">
              {post.content.description}
            </p>
          </div>

          {isHistoricalPost && historicalContent ? (
            <>
              <div className="bg-gradient-to-br from-[#a50d1b] to-[#3f0003] text-white rounded-3xl p-8 md:p-12 mb-12">
                <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
                  <Trophy className="w-8 h-8" />
                  {historicalContent.title}
                </h2>

                <div className="grid md:grid-cols-2 gap-8 mb-8">
                  <div>
                    <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
                      <Star className="w-6 h-6" />
                      Principais Conquistas
                    </h3>
                    <ul className="space-y-3">
                      {historicalContent.highlights.map((highlight, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <span className="w-2 h-2 bg-white rounded-full mt-2 flex-shrink-0" />
                          <span className="text-white/95">{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
                      <Users className="w-6 h-6" />
                      Equipe Técnica
                    </h3>
                    <p className="text-white/95 mb-4">
                      <strong>Técnico:</strong> {historicalContent.team.coach}
                    </p>
                    <p className="text-white/95 mb-2"><strong>Atletas:</strong></p>
                    <div className="grid grid-cols-2 gap-2">
                      {historicalContent.team.players.map((player, index) => (
                        <p key={index} className="text-white/90 text-sm">• {player}</p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-6 mb-12">
                <h2 className="text-3xl font-bold text-[#3f434b] mb-6">A História Completa</h2>
                {historicalContent.story.map((paragraph, index) => (
                  <p key={index} className="text-lg text-gray-700 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 md:p-12 mb-12 border border-gray-200">
                <h2 className="text-3xl font-bold text-[#3f434b] mb-8 flex items-center gap-3">
                  <Award className="w-8 h-8 text-[#a50d1b]" />
                  Títulos e Conquistas
                </h2>

                <div className="grid md:grid-cols-2 gap-6">
                  {historicalContent.achievements.map((achievement, index) => (
                    <div
                      key={index}
                      className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-shadow"
                    >
                      <h3 className="text-xl font-bold text-[#a50d1b] mb-3">
                        {achievement.title}
                      </h3>
                      <p className="text-gray-700">{achievement.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="bg-gradient-to-br from-[#a50d1b] to-[#3f0003] text-white rounded-3xl p-8 md:p-12 mb-12">
            <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
              <Trophy className="w-8 h-8" />
              Informações do Evento
            </h2>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <Calendar className="w-6 h-6 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-lg mb-1">Data</h3>
                    <p className="text-white/90">{post.content.details.date}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-lg mb-1">Local</h3>
                    <p className="text-white/90">{post.content.details.location}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="w-6 h-6 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-lg mb-1">Duração dos Jogos</h3>
                    <p className="text-white/90">{post.content.details.duration}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <DollarSign className="w-6 h-6 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-lg mb-1">Taxa de Inscrição</h3>
                    <p className="text-white/90">{post.content.details.registrationFee}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <Award className="w-6 h-6 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-lg mb-2">Premiação</h3>
                    <ul className="space-y-2">
                      {post.content.details.awards.map((award, index) => (
                        <li key={index} className="text-white/90 flex items-center gap-2">
                          <span className="w-2 h-2 bg-white rounded-full" />
                          {award}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Users className="w-6 h-6 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-lg mb-1">Vagas</h3>
                    <p className="text-white/90">{post.content.details.vacancies}</p>
                  </div>
                </div>

                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4">
                  <p className="text-sm font-semibold mb-2">Prazo de Inscrição</p>
                  <p className="text-2xl font-bold">{post.content.details.registrationDeadline}</p>
                </div>
              </div>
            </div>
          </div>
          )}

          {!isHistoricalPost && (
          <>
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 mb-12 border border-gray-100">
            <h2 className="text-3xl font-bold text-[#3f434b] mb-8 flex items-center gap-3">
              <Users className="w-8 h-8 text-[#a50d1b]" />
              Categorias
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {post.content.details.categories.map((category, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-shadow"
                >
                  <h3 className="text-2xl font-bold text-[#a50d1b] mb-2">
                    {category.name}
                  </h3>
                  <p className="text-gray-600">{category.birthYears}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 md:p-12 mb-12 border border-gray-200">
            <h2 className="text-3xl font-bold text-[#3f434b] mb-6 flex items-center gap-3">
              <Phone className="w-8 h-8 text-[#a50d1b]" />
              Inscreva sua Equipe
            </h2>

            <p className="text-lg text-gray-700 mb-6">
              Entre em contato para realizar a inscrição da sua equipe:
            </p>

            <div className="space-y-4 mb-8">
              {post.content.details.contacts.map((contact, index) => (
                <p key={index} className="text-gray-700 font-medium flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#a50d1b] rounded-full" />
                  {contact}
                </p>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => handleWhatsAppRegistration('5555996878669')}
                className="group px-8 py-4 bg-[#a50d1b] text-white rounded-full font-semibold text-lg hover:bg-[#3f0003] transition-all duration-300 flex items-center justify-center gap-3 hover:gap-4 shadow-lg animate-pulse-scale"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004c-1.577 0-3.084.469-4.37 1.353l-.313.179L3.733 5.368l.951 3.095.192.31c-.243 1.301.066 2.72.923 3.851 1.11 1.511 3.01 2.835 5.807 2.835 1.532 0 2.96-.39 4.159-1.13l.307-.178 3.16.988-.987-3.085-.196-.303c.67-1.19 1.05-2.566 1.05-4.02 0-4.572-3.732-8.289-8.323-8.289zM12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0z" />
                </svg>
                Inscrever via WhatsApp (55) 99687-8669
              </button>

              <button
                onClick={() => handleWhatsAppRegistration('5555991924379')}
                className="group px-8 py-4 bg-transparent border-2 border-[#a50d1b] text-[#a50d1b] rounded-full font-semibold text-lg hover:bg-[#a50d1b] hover:text-white transition-all duration-300 flex items-center justify-center gap-3 hover:gap-4"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004c-1.577 0-3.084.469-4.37 1.353l-.313.179L3.733 5.368l.951 3.095.192.31c-.243 1.301.066 2.72.923 3.851 1.11 1.511 3.01 2.835 5.807 2.835 1.532 0 2.96-.39 4.159-1.13l.307-.178 3.16.988-.987-3.085-.196-.303c.67-1.19 1.05-2.566 1.05-4.02 0-4.572-3.732-8.289-8.323-8.289zM12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0z" />
                </svg>
                Contato Alternativo (55) 99192-4379
              </button>
            </div>

            <div className="mt-8 pt-8 border-t border-gray-200">
              <p className="text-sm text-gray-600">
                <strong>Apoio:</strong> {post.content.details.support}
              </p>
            </div>
          </div>
          </>
          )}
        </div>
      </article>

      <Footer />
    </div>
  );
}
