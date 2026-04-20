const Footer = () => {
  return (
    <footer className="bg-surface-container-low border-t border-outline-variant/30">
      <div className="max-w-7xl mx-auto px-8 pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand column */}
          <div className="space-y-6">
            <div className="text-2xl font-bold font-headline text-primary tracking-tighter">
              The Artisanal Churn
            </div>
            <p className="text-on-surface-variant leading-relaxed">
              Geleneksel yöntemlerle, taze çiftlik sütü ve en kaliteli meyveleri
              kullanarak butik dondurma sanatını her gün yeniden keşfediyoruz.
            </p>
            <div className="flex gap-4">
              {[
                { icon: "share", label: "share" },
                { icon: "camera_alt", label: "instagram" },
                { icon: "public", label: "website" },
              ].map(({ icon, label }) => (
                <a
                  key={label}
                  href="#"
                  className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center text-primary hover:bg-secondary hover:text-white transition-all"
                >
                  <span className="material-symbols-outlined text-xl">{icon}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Keşfet */}
          <div>
            <h4 className="font-headline font-bold text-lg mb-6 text-primary">
              Keşfet
            </h4>
            <ul className="space-y-4 text-on-surface-variant font-medium">
              {["Mağaza", "Mevsimlik Tatlar", "Hediye Kartları", "Blog"].map(
                (item) => (
                  <li key={item}>
                    <a href="#" className="hover:text-secondary transition-colors">
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Kurumsal */}
          <div>
            <h4 className="font-headline font-bold text-lg mb-6 text-primary">
              Kurumsal
            </h4>
            <ul className="space-y-4 text-on-surface-variant font-medium">
              {["Hakkımızda", "Sürdürülebilirlik", "Mağazalarımız", "SSS"].map(
                (item) => (
                  <li key={item}>
                    <a href="#" className="hover:text-secondary transition-colors">
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* İletişim */}
          <div>
            <h4 className="font-headline font-bold text-lg mb-6 text-primary">
              İletişim
            </h4>
            <ul className="space-y-4 text-on-surface-variant font-medium">
              <li className="flex gap-3">
                <span className="material-symbols-outlined text-secondary shrink-0">
                  location_on
                </span>
                <span>
                  Nişantaşı Mah. Ihlamur Yolu Sok. No:12 Şişli, İstanbul
                </span>
              </li>
              <li className="flex gap-3">
                <span className="material-symbols-outlined text-secondary shrink-0">
                  mail
                </span>
                <span>merhaba@artisanalchurn.com</span>
              </li>
              <li className="flex gap-3">
                <span className="material-symbols-outlined text-secondary shrink-0">
                  call
                </span>
                <span>+90 212 555 01 23</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-outline-variant/20 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-sm text-on-surface-variant italic">
            © 2026 The Artisanal Churn. All rights reserved. Built with LOVE by ℳDKod🩷
          </p>
          <div className="flex gap-8 text-xs font-semibold text-on-surface-variant uppercase tracking-wider">
            {["Gizlilik Politikası", "Kullanım Koşulları", "KVKK"].map((item) => (
              <a key={item} href="#" className="hover:text-primary transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
