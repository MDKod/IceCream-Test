import { useState } from "react";
import { useDispatch } from "react-redux";
import { addItem } from "../../redux/basketSlice";

const ProductCard = ({
	id,
	name,
	description,
	price,
	image,
	badge,
	badgeVariant,
}) => {
	const [selectedOption, setSelectedOption] = useState("kulah");
	const dispatch = useDispatch();

	const badgeClass =
		badgeVariant === "tertiary"
			? "bg-tertiary-container text-secondary"
			: "bg-secondary-container text-secondary";

	return (
		<div className="group bg-surface-container-lowest rounded-2xl overflow-hidden transition-all hover:shadow-xl duration-500 flex flex-col h-full border border-outline-variant/20">
			<div className="relative h-64 overflow-hidden">
				<img
					src={image}
					alt={name}
					loading="lazy"
					decoding="async"
					className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
				/>
				{badge && (
					<span
						className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold shadow-sm ${badgeClass}`}>
						{badge}
					</span>
				)}
			</div>

			<div className="p-6 flex flex-col grow">
				<h3 className="text-xl font-bold mb-1 text-primary">{name}</h3>
				<p className="text-sm text-on-surface-variant mb-4">{description}</p>

				{/* Segmented control */}
				<div className="flex p-1 bg-surface-container rounded-full mb-4 text-xs font-bold">
					{[
						{ value: "kulah", label: "Külah" },
						{ value: "kap", label: "Kap" },
					].map(({ value, label }) => (
						<button
							key={value}
							onClick={() => setSelectedOption(value)}
							className={`flex-1 text-center py-2 rounded-full cursor-pointer transition-colors ${
								selectedOption === value
									? "bg-on-surface text-surface"
									: "text-on-surface-variant hover:bg-surface-container-high"
							}`}>
							{label}
						</button>
					))}
				</div>

				<div className="mt-auto flex items-center justify-between">
					<span className="text-2xl font-black text-primary">{price} ₺</span>
					<button
						onClick={() =>
							dispatch(
								addItem({ id, name, price, image, serveType: selectedOption }),
							)
						}
						className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center hover:bg-secondary hover:scale-110 transition-all">
						<span className="material-symbols-outlined text-xl">
							shopping_cart
						</span>
					</button>
				</div>
			</div>
		</div>
	);
};

export default ProductCard;
