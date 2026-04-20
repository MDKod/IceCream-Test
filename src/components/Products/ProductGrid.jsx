import { useState } from "react";
import useProducts from "../../hooks/useProducts";
import ProductCard from "./ProductCard";

const FILTERS = ["Tümü", "Klasik", "Meyveli", "Vegan"];

const ProductGrid = () => {
	const [activeFilter, setActiveFilter] = useState("Tümü");
	const { products, loading, error } = useProducts();

	const filtered =
		activeFilter === "Tümü"
			? products
			: products.filter(
					(p) => p.category.toLowerCase() === activeFilter.toLowerCase(),
				);

	return (
		<section className="bg-surface-container-low py-16 md:py-24 rounded-t-xl border-t border-outline-variant/30">
			<div className="max-w-7xl mx-auto px-4 sm:px-8">
				{/* Header row */}
				<div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 md:mb-16 gap-6 md:gap-8">
					<div>
						<h2 className="font-headline text-3xl sm:text-4xl md:text-5xl font-black text-primary mb-3 md:mb-4">
							Butik Tatlarımız
						</h2>
						<p className="text-on-surface-variant font-medium">
							Özenle seçilmiş malzemeler, benzersiz tarifler.
						</p>
					</div>

					{/* Filter pills — scrollable on mobile */}
					<div className="flex overflow-x-auto gap-2 p-1 bg-surface-container rounded-full border border-outline-variant/20 max-w-full [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
						{FILTERS.map((filter) => (
							<button
								key={filter}
								onClick={() => setActiveFilter(filter)}
								className={`whitespace-nowrap px-5 sm:px-6 py-2 rounded-full font-bold transition-all ${
									activeFilter === filter
										? "bg-primary text-on-primary shadow-md"
										: "hover:bg-surface-container-highest transition-all text-on-surface-variant font-medium"
								}`}>
								{filter}
							</button>
						))}
					</div>
				</div>

				{/* Loading state */}
				{loading && (
					<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
						{Array.from({ length: 8 }).map((_, i) => (
							<div
								key={i}
								className="bg-surface-container-lowest rounded-2xl overflow-hidden animate-pulse">
								<div className="h-64 bg-surface-container" />
								<div className="p-6 space-y-3">
									<div className="h-5 bg-surface-container rounded-full w-3/4" />
									<div className="h-4 bg-surface-container rounded-full w-full" />
									<div className="h-4 bg-surface-container rounded-full w-2/3" />
									<div className="h-10 bg-surface-container rounded-full mt-4" />
								</div>
							</div>
						))}
					</div>
				)}

				{/* Error state */}
				{error && !loading && (
					<div className="flex flex-col items-center justify-center py-24 gap-4 text-center">
						<span className="material-symbols-outlined text-5xl text-primary opacity-60">
							sentiment_dissatisfied
						</span>
						<p className="text-on-surface-variant font-medium max-w-sm">
							Ürünler yüklenemedi. Lütfen json-server&#39;ın çalıştığından emin
							olun.
						</p>
						<p className="text-xs text-on-surface-variant/60 font-mono">
							{error}
						</p>
					</div>
				)}

				{/* Product grid */}
				{!loading && !error && (
					<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
						{filtered.length > 0 ? (
							filtered.map((product) => (
								<ProductCard key={product.id} {...product} />
							))
						) : (
							<p className="col-span-full text-center text-on-surface-variant font-medium py-16">
								Bu kategoride ürün bulunamadı.
							</p>
						)}
					</div>
				)}
			</div>
		</section>
	);
};

export default ProductGrid;
