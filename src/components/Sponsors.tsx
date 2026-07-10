import { useState, useEffect } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function Sponsors() {
  const { ref, isVisible } = useScrollAnimation();
  const [currentIndex, setCurrentIndex] = useState(0);

  const sponsors = [
    'https://i.ibb.co/fLHZP5H/1-3.webp',
    'https://i.ibb.co/G4SChXq1/3-3.webp',
    'https://i.ibb.co/MxBcJdsq/2-3.webp',
    'https://i.ibb.co/qMMf9MWn/4-3.webp',
    'https://i.ibb.co/RpdXwYkM/5-2.webp',
    'https://i.ibb.co/FLq9CQpy/6.webp',
    'https://i.ibb.co/nsXX7rsg/colaborador-novo.jpg',
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % sponsors.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [sponsors.length]);

  const getVisibleSponsors = () => {
    return [
      sponsors[currentIndex],
      sponsors[(currentIndex + 1) % sponsors.length],
    ];
  };

  return (
    <section className="py-12 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-[#3f434b] mb-6">
            Apoiadores
          </h2>
          <div className="w-24 h-1 bg-[#a50d1b] mx-auto rounded-full" />
        </div>

        <div
          ref={ref}
          className={`transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="hidden md:flex flex-wrap justify-center items-center gap-6 md:gap-8">
            {sponsors.map((sponsor, index) => (
              <div
                key={index}
                className="flex items-center justify-center p-6 md:p-8 bg-gray-50 rounded-2xl hover:shadow-lg transition-shadow duration-300"
              >
                <img
                  src={sponsor}
                  alt={`Apoiador ${index + 1}`}
                  className="h-24 md:h-28 object-contain"
                />
              </div>
            ))}
          </div>

          <div className="md:hidden">
            <div className="flex gap-4 justify-center items-center min-h-32">
              {getVisibleSponsors().map((sponsor, index) => (
                <div
                  key={`${currentIndex}-${index}`}
                  className="flex-shrink-0 w-32 h-32 flex items-center justify-center p-4 bg-gray-50 rounded-2xl transition-opacity duration-500"
                >
                  <img
                    src={sponsor}
                    alt={`Apoiador ${index + 1}`}
                    className="h-20 w-full object-contain"
                  />
                </div>
              ))}
            </div>

            <div className="flex justify-center gap-2 mt-6">
              {sponsors.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex ? 'bg-[#a50d1b] w-6' : 'bg-gray-300'
                  }`}
                  aria-label={`Ir para apoiador ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
