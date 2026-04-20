import { useState } from "react";
import { useSelector } from "react-redux";
import { selectTotalQuantity } from "../../redux/basketSlice";

const NAV_LINKS = ["Mağaza", "Hakkımızda", "Blog", "İletişim"];

const Header = ({ onOpenBasket }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const totalQuantity = useSelector(selectTotalQuantity);

  return (
    <header className="fixed top-0 w-full z-50 glass-nav border-b border-outline-variant/30">
      <nav className="flex justify-between items-center px-4 sm:px-8 py-4 max-w-7xl mx-auto">
        <div className="text-xl sm:text-2xl font-bold font-headline text-primary tracking-tighter">
          The Artisanal Churn
        </div>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center space-x-8">
          {NAV_LINKS.map((link, i) => (
            <a
              key={link}
              href="#"
              className={
                i === 0
                  ? "text-primary font-bold border-b-2 border-primary pb-1 font-headline tracking-tight text-lg"
                  : "text-on-surface-variant font-medium hover:text-secondary transition-colors font-headline tracking-tight text-lg"
              }
            >
              {link}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onOpenBasket}
            className="relative p-2 text-primary hover:text-secondary transition-colors"
          >
            <span className="material-symbols-outlined text-2xl">shopping_bag</span>
            {totalQuantity > 0 && (
              <span className="absolute top-0 right-0 bg-secondary text-on-secondary text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                {totalQuantity}
              </span>
            )}
          </button>

          {/* Hamburger */}
          <button
            className="md:hidden p-2 text-primary hover:text-secondary transition-colors"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Menüyü aç/kapat"
          >
            <span className="material-symbols-outlined text-2xl">
              {menuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div 
        data-testid="mobile-menu" className="md:hidden bg-surface/95 backdrop-blur-md border-t border-outline-variant/20 px-4 py-6 flex flex-col gap-5">
          {NAV_LINKS.map((link, i) => (
            <a
              key={link}
              href="#"
              onClick={() => setMenuOpen(false)}
              className={
                i === 0
                  ? "text-primary font-bold font-headline text-lg tracking-tight"
                  : "text-on-surface-variant font-medium font-headline text-lg tracking-tight hover:text-secondary transition-colors"
              }
            >
              {link}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};

export default Header;
