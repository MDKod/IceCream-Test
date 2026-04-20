const Hero = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-8 mb-16 md:mb-24 overflow-hidden">
      <div className="grid lg:grid-cols-2 items-center gap-10 lg:gap-16">
        {/* Text column */}
        <div className="relative z-10 text-center lg:text-left">
          <span className="inline-block px-4 py-1 rounded-full bg-secondary-container text-secondary text-sm font-semibold mb-6">
            Geleneksel Sanat, Modern Lezzet
          </span>
          <h1 className="font-headline text-4xl sm:text-5xl md:text-7xl font-bold text-primary leading-[1.1] mb-6 md:mb-8 tracking-tighter">
            Her Lokmada
            <div>
              <span className="italic text-secondary">Mutluluk Şöleni</span>
            </div>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-on-surface-variant leading-relaxed max-w-lg mb-8 md:mb-10 mx-auto lg:mx-0">
            Çiftlikten gelen taze süt, özenle seçilmiş meyveler ve butik üretim
            anlayışıyla hazırlanan gerçek dondurma deneyimi sizi bekliyor.
          </p>
          <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
            <button className="px-6 sm:px-8 py-3 sm:py-4 bg-primary text-on-primary rounded-full font-bold text-base sm:text-lg hover:shadow-xl hover:bg-black transition-all active:scale-95">
              Şimdi Keşfet
            </button>
            <button className="px-6 sm:px-8 py-3 sm:py-4 bg-surface-container-lowest text-primary rounded-full font-bold text-base sm:text-lg hover:bg-surface-container transition-all active:scale-95 border border-outline-variant/50">
              Hikayemiz
            </button>
          </div>
        </div>

        {/* Image column */}
        <div className="relative mt-8 lg:mt-0">
          <div className="absolute -top-12 -right-12 w-64 h-64 bg-secondary-container/30 rounded-full blur-3xl -z-10"></div>
          <div className="absolute -bottom-12 -left-12 w-72 h-72 bg-primary-container/40 rounded-full blur-3xl -z-10"></div>

          <div className="hero-oval w-full max-w-sm sm:max-w-md mx-auto lg:mx-0 aspect-4/5 overflow-hidden bg-surface-container shadow-2xl border-8 border-white">
            <img
              src="/io.png"
              alt="A joyful, curly-haired child with a big smile eating a delicious artisanal strawberry ice cream cone"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Testimonial card */}
          <div className="absolute bottom-0 -left-2 sm:-left-6 md:bottom-12 md:-left-12 bg-white/95 backdrop-blur-md p-4 sm:p-6 rounded-2xl shadow-xl max-w-55 sm:max-w-xs z-20 border border-secondary-container">
            <div className="flex items-center gap-2 mb-2">
              <span
                className="material-symbols-outlined text-secondary text-base sm:text-xl"
                style={{ fontVariationSettings: '"FILL" 1' }}
              >
                star
              </span>
              <span className="font-bold text-primary text-xs sm:text-sm">4.9/5 Müşteri Memnuniyeti</span>
            </div>
            <p className="text-xs text-on-surface-variant italic">
              "Hayatımda yediğim en taze ve yoğun meyveli dondurma!"
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
