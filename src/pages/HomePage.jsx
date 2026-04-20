import { useState } from "react";
import BasketDrawer from "../components/BasketDrawer/BasketDrawer.jsx";
import Features from "../components/Features/Features.jsx";
import Footer from "../components/Footer/Footer.jsx";
import Header from "../components/Header/Header.jsx";
import Hero from "../components/Hero/Hero.jsx";
import Newsletter from "../components/Newsletter/Newsletter.jsx";
import ProductGrid from "../components/Products/ProductGrid.jsx";

const HomePage = () => {
	const [basketOpen, setBasketOpen] = useState(false);

	return (
		<>
			<Header onOpenBasket={() => setBasketOpen(true)} />
			<main className="pt-24">
				<Hero />
				<ProductGrid />
				<Features />
				<Newsletter />
			</main>
			<Footer />
			<BasketDrawer isOpen={basketOpen} onClose={() => setBasketOpen(false)} />
		</>
	);
};

export default HomePage;
