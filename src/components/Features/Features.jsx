const featureSections = [
  {
    id: 1,
    title: "Gerçek Çiftlik Sütü",
    description:
      "Dondurmalarımızın sırrı, her sabah yerel mandıralardan gelen taze ve tam yağlı çiftlik sütünde saklı. Hiçbir koruyucu madde içermeyen sütümüzle o tanıdık, gerçek lezzeti sunuyoruz.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBBd8oQgy0x-keAWkCb2S9pmlJKALCi8hu6vnpt395fpanG-hX_F9SHLuK7pPNK6Miduli9z-8raWlDc4SC8xYdX98VCYNlKwRFxTfU-GK1r75p6xcQxCCjgzkrjaAgpY1odDpmoe1hHVxn6LKjLTULtmFbgFs7DpysLtf0KIP6NyFO2osLBLIPq29y9aXYDfegBBp16gLuPmn_mYDzflRKkCyePVoK0CxtmEocqKuol-0IrnU6cUKbLDX7tIj2MD4wPaZfUekw5ehv",
    imageAlt: "Traditional glass milk bottles",
    direction: "normal",
    imageRotation: "rotate-2",
    extras: {
      type: "checklist",
      items: ["Günlük Taze Teslimat", "%100 Doğal İçerik"],
    },
  },
  {
    id: 2,
    title: "Sıfır Atık, Tam Lezzet",
    description:
      "Yenilebilir kornetler ve tahta kaşıklar, FSC sertifikalı şeker kamışı küspesinden kompostlanabilir bardaklar ve kendi kabını getirenlere özel depozito uygulaması — her lokmada hem lezzet hem sorumluluk.",
    image: "/ad740f3c6344c66934cbda72b445f28eb7249d8e81a8487985b9f79ff4f9942b.png",
    imageAlt: "Yenilebilir kornetler, kompostlanabilir bardaklar ve yeniden kullanılabilir kaplar",
    direction: "reverse",
    imageRotation: "-rotate-2",
    fullImage: true,
    extras: {
      type: "icon-grid",
      items: [
        { icon: "lunch_dining", label: "Yenilebilir Kornet & Kaşık" },
        { icon: "compost", label: "Kompostlanabilir Bardak" },
        { icon: "recycling", label: "Depozito Uygulaması" },
        { icon: "forest", label: "FSC Sertifikalı" },
      ],
    },
  },
  {
    id: 3,
    title: "Butik Üretim",
    description:
      "Fabrikasyon üretime karşıyız. Dondurmalarımız küçük partiler halinde, her biri bir sanat eseri titizliğiyle, ustalarımızın elinden çıkıyor. Bu sayede her kaşıkta aynı tazeliği garanti ediyoruz.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDV7c4ma4E0q5VY08IwM8qQi0ZBlAoFXIcdeOk0KZGBip6AAl1d13VpjeHjBV6YlQi2IIPgX2G18snvLY5yUUujQuDzlXJ8Hq0lygARf8xQfajB7xu1NgTrUhiD3zkzn4RU1TLDl41ox9VDECxrBIB1ulga7-wLJOB70JzEwtmsFXM0J-fBoRmR7YJ9-Y6m8PxPInENtXOJz8_9Z4cxerYzMWPhmcciI_9GaYspuRyELH2CgeG-hRLfHvDiXuTZKQpYW7wQLR5lr6b5",
    imageAlt: "Artisan ice cream maker",
    direction: "normal",
    imageRotation: "rotate-1",
    extras: {
      type: "button",
      label: "Atölyemizi Ziyaret Edin",
    },
  },
];

const FeatureExtras = ({ extras }) => {
  if (extras.type === "checklist") {
    return (
      <ul className="space-y-4">
        {extras.items.map((item) => (
          <li key={item} className="flex items-center gap-3">
            <span
              className="material-symbols-outlined text-secondary"
              style={{ fontVariationSettings: '"FILL" 1' }}
            >
              check_circle
            </span>
            <span className="font-bold text-primary">{item}</span>
          </li>
        ))}
      </ul>
    );
  }

  if (extras.type === "icon-grid") {
    return (
      <div className="grid grid-cols-2 gap-4">
        {extras.items.map(({ icon, label }) => (
          <div
            key={label}
            className="p-4 bg-tertiary-container/30 rounded-2xl text-center border border-tertiary-container/50"
          >
            <span className="material-symbols-outlined text-secondary text-3xl mb-2 block">
              {icon}
            </span>
            <p className="font-bold text-sm text-primary">{label}</p>
          </div>
        ))}
      </div>
    );
  }

  if (extras.type === "button") {
    return (
      <button className="px-6 py-3 bg-secondary text-on-secondary rounded-full font-bold hover:bg-primary transition-all shadow-lg">
        {extras.label}
      </button>
    );
  }

  return null;
};

const Features = () => {
  return (
    <section className="py-16 md:py-24 px-4 sm:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-16 md:space-y-24">
        {featureSections.map((section) => (
          <div
            key={section.id}
            className={`flex flex-col items-center gap-8 md:gap-12 ${
              section.direction === "reverse"
                ? "md:flex-row-reverse"
                : "md:flex-row"
            }`}
          >
            {/* Text */}
            <div
              className={`flex-1 text-center md:text-left ${
                section.direction === "reverse" ? "md:pl-12" : "md:pr-12"
              }`}
            >
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-black mb-4 md:mb-6 text-primary">
                {section.title}
              </h3>
              <p className="text-base sm:text-lg text-on-surface-variant leading-relaxed mb-6 md:mb-8">
                {section.description}
              </p>
              <div className="flex justify-center md:justify-start">
                <FeatureExtras extras={section.extras} />
              </div>
            </div>

            {/* Image */}
            <div className="flex-1 w-full">
              <div
                className={`rounded-2xl overflow-hidden shadow-2xl ${section.imageRotation} hover:rotate-0 transition-transform duration-500 border-4 border-white ${section.fullImage ? "" : "h-64 sm:h-80 md:h-100"}`}
              >
                <img
                  src={section.image}
                  alt={section.imageAlt}
                  className={`w-full ${section.fullImage ? "h-auto" : "h-full object-cover"}`}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
