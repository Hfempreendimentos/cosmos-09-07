import { useState, useCallback, useEffect } from 'react';
import { X, Play, ChevronLeft, ChevronRight } from 'lucide-react';

interface MediaItem {
  type: 'image' | 'video';
  url: string;
  alt: string;
  thumbnail?: string;
}

export default function GallerySimple() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const media: MediaItem[] = [
    { type: 'image', url: 'https://i.ibb.co/0jh3LMtc/5.jpg', alt: 'Galeria 1' },
    { type: 'image', url: 'https://i.ibb.co/ymxK7hHp/1.jpg', alt: 'Galeria 2' },
    { type: 'image', url: 'https://i.ibb.co/8gtHFtV2/2.jpg', alt: 'Galeria 3' },
    { type: 'image', url: 'https://i.postimg.cc/gkjYkqzk/1.jpg', alt: 'Galeria 4' },
    { type: 'image', url: 'https://i.ibb.co/4rTBkd0/3.jpg', alt: 'Galeria 5' },
    { type: 'image', url: 'https://i.postimg.cc/Y2brHyH4/2.jpg', alt: 'Galeria 6' },
    { type: 'image', url: 'https://i.ibb.co/ynzCj60m/4.jpg', alt: 'Galeria 7' },
    { type: 'image', url: 'https://i.postimg.cc/rFs8FCVw/3.jpg', alt: 'Galeria 8' },
    { type: 'video', url: 'https://res.cloudinary.com/dg2ajrwtk/video/upload/v1771968293/V%C3%ADdeo_cosmos_jo11yy.mp4', alt: 'Vídeo 1', thumbnail: 'https://i.ibb.co/XfCBzWph/capa.webp' },
    { type: 'image', url: 'https://i.ibb.co/nM81LFX2/8.jpg', alt: 'Galeria 9' },
    { type: 'image', url: 'https://i.ibb.co/ZzVgLs0b/9.jpg', alt: 'Galeria 10' },
    { type: 'image', url: 'https://i.ibb.co/tp7mH3W4/10.jpg', alt: 'Galeria 11' },
    { type: 'image', url: 'https://i.ibb.co/cXspQCjf/11.jpg', alt: 'Galeria 12' },
    { type: 'image', url: 'https://i.ibb.co/Vcqk3LP5/12.jpg', alt: 'Galeria 13' },
    { type: 'image', url: 'https://i.ibb.co/JWt9RsFN/13.jpg', alt: 'Galeria 14' },
    { type: 'image', url: 'https://i.ibb.co/7tZ4xng8/futuros-talentos.jpg', alt: 'Galeria 15' },
    { type: 'image', url: 'https://i.ibb.co/chfz8FsV/15-correto.webp', alt: 'Galeria 16' },
    { type: 'video', url: 'https://res.cloudinary.com/drqk2a0tm/video/upload/v1783649028/WhatsApp_Video_2026-07-09_at_21.21.00_sgp77k.mp4', alt: 'Vídeo 2' },
  ];

  const goPrev = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? null : (prev - 1 + media.length) % media.length));
  }, [media.length]);

  const goNext = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % media.length));
  }, [media.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'Escape') setSelectedIndex(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedIndex, goPrev, goNext]);

  const selectedMedia = selectedIndex !== null ? media[selectedIndex] : null;

  return (
    <section className="py-12 md:py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#3f434b] mb-6">
            Momentos que Transformam
          </h2>
          <div className="w-24 h-1 bg-[#a50d1b] mx-auto rounded-full mb-4" />
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Vidas sendo transformadas através do futebol e inclusão social
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {media.map((item, index) => (
            <div
              key={index}
              onClick={() => setSelectedIndex(index)}
              className="relative aspect-video rounded-2xl overflow-hidden cursor-pointer group shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              {item.type === 'image' ? (
                <img
                  src={item.url}
                  alt={item.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              ) : (
                <>
                  {item.thumbnail ? (
                    <img
                      src={item.thumbnail}
                      alt={item.alt}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  ) : (
                    <video
                      src={item.url}
                      className="w-full h-full object-cover"
                      muted
                    />
                  )}
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/50 transition-colors">
                    <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Play className="w-8 h-8 text-[#a50d1b] ml-1" />
                    </div>
                  </div>
                </>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#3f0003]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>
      </div>

      {selectedMedia && (
        <div
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedIndex(null)}
        >
          <button
            onClick={() => setSelectedIndex(null)}
            className="absolute top-4 right-4 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-white/20 transition-colors z-10"
          >
            <X className="w-6 h-6 text-white" />
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); goPrev(); }}
            className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-white/20 transition-colors z-10"
          >
            <ChevronLeft className="w-7 h-7 md:w-8 md:h-8 text-white" />
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); goNext(); }}
            className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-white/20 transition-colors z-10"
          >
            <ChevronRight className="w-7 h-7 md:w-8 md:h-8 text-white" />
          </button>

          <div className="max-w-5xl w-full" onClick={(e) => e.stopPropagation()}>
            {selectedMedia.type === 'image' ? (
              <img
                src={selectedMedia.url}
                alt={selectedMedia.alt}
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
            ) : (
              <video
                src={selectedMedia.url}
                controls
                autoPlay
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
            )}
          </div>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/70 text-sm">
            {(selectedIndex ?? 0) + 1} / {media.length}
          </div>
        </div>
      )}
    </section>
  );
}
