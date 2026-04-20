import { useState } from "react";

const Newsletter = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <section className="max-w-7xl mx-auto px-8 mb-24">
      <div className="bg-primary text-on-primary p-12 md:p-20 rounded-3xl relative overflow-hidden text-center shadow-2xl">
        <div className="relative z-10">
          <h2 className="font-headline text-3xl md:text-5xl font-black mb-6 text-white">
            Yeni Tatlardan İlk Siz Haberdar Olun
          </h2>
          <p className="text-lg opacity-90 mb-10 max-w-2xl mx-auto text-primary-fixed">
            Sınırlı sayıda üretilen mevsimlik lezzetlerimizi, atölye
            etkinliklerimizi ve size özel sürpriz indirimleri kaçırmayın.
          </p>
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto"
          >
            <input
              type="email"
              required
              placeholder="E-posta adresiniz"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-6 py-4 rounded-full bg-white/10 border border-white/30 focus:outline-none focus:ring-2 focus:ring-secondary text-white placeholder:text-white/60 text-lg"
            />
            <button
              type="submit"
              className="px-10 py-4 bg-white text-primary rounded-full font-bold text-lg hover:scale-105 transition-transform shadow-lg"
            >
              Abone Ol
            </button>
          </form>
        </div>
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-secondary/20 blur-3xl rounded-full"></div>
        <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-tertiary/20 blur-3xl rounded-full"></div>
      </div>
    </section>
  );
};

export default Newsletter;
