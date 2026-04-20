import { useDispatch, useSelector } from "react-redux";
import {
	clearBasket,
	decreaseQuantity,
	increaseQuantity,
	removeItem,
	selectTotalPrice,
	selectTotalQuantity,
} from "../../redux/basketSlice";

const serveTypeLabel = (type) => (type === "kulah" ? "Külah" : "Kap");

const BasketDrawer = ({ isOpen, onClose }) => {
	const dispatch = useDispatch();
	const items = useSelector((state) => state.basket.items);
	const totalQuantity = useSelector(selectTotalQuantity);
	const totalPrice = useSelector(selectTotalPrice);

	const handleConfirm = () => {
		dispatch(clearBasket());
		onClose();
	};

	return (
		<>
			{isOpen && (
				<div
					className="fixed inset-0 z-40 bg-surface/60 backdrop-blur-sm"
					onClick={onClose}
				/>
			)}

			{isOpen && (
				<div
					className={`fixed top-0 right-0 h-full w-full max-w-md z-50 bg-surface-container-lowest shadow-2xl flex flex-col transition-transform duration-300 ${
						isOpen ? "translate-x-0" : "translate-x-full"
					}`}>
					{/* Header */}
					<div className="flex items-center justify-between px-6 py-5 border-b border-outline-variant/30">
						<div className="flex items-center gap-2">
							<span className="material-symbols-outlined text-primary">
								shopping_bag
							</span>
							<h2 className="font-headline text-xl font-bold text-primary">
								Sepetim
							</h2>
							{totalQuantity > 0 && (
								<span className="bg-secondary text-on-secondary text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full">
									{totalQuantity}
								</span>
							)}
						</div>
						<button
							onClick={onClose}
							className="p-2 rounded-full hover:bg-surface-container text-on-surface-variant transition-colors">
							<span className="material-symbols-outlined">close</span>
						</button>
					</div>

					{/* Items */}
					<div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
						{items.length === 0 ? (
							<div className="flex flex-col items-center justify-center h-full gap-4 text-center py-16">
								<span className="material-symbols-outlined text-5xl text-primary opacity-40">
									shopping_cart
								</span>
								<p className="text-on-surface-variant font-medium">
									Sepetiniz boş
								</p>
							</div>
						) : (
							items.map((item) => (
								<div
									key={`${item.id}-${item.serveType}`}
									className="flex items-center gap-3 bg-surface-container-low rounded-2xl p-3">
									<img
										src={item.image}
										alt={item.name}
										className="w-16 h-16 object-cover rounded-xl shrink-0"
									/>

									<div className="flex-1 min-w-0">
										<p className="font-bold text-sm text-primary truncate">
											{item.name}
										</p>
										<p className="text-xs text-on-surface-variant">
											{serveTypeLabel(item.serveType)}
										</p>
										<p className="text-sm font-bold text-on-surface mt-0.5">
											{item.price} ₺
										</p>
									</div>

									<div className="flex items-center gap-1.5">
										<button
											onClick={() =>
												dispatch(
													decreaseQuantity({
														id: item.id,
														serveType: item.serveType,
													}),
												)
											}
											className="w-7 h-7 rounded-full bg-surface-container-high text-on-surface flex items-center justify-center hover:bg-surface-container-highest transition-colors text-sm font-bold">
											−
										</button>
										<span className="w-5 text-center text-sm font-bold text-on-surface">
											{item.quantity}
										</span>
										<button
											onClick={() =>
												dispatch(
													increaseQuantity({
														id: item.id,
														serveType: item.serveType,
													}),
												)
											}
											className="w-7 h-7 rounded-full bg-surface-container-high text-on-surface flex items-center justify-center hover:bg-surface-container-highest transition-colors text-sm font-bold">
											+
										</button>
									</div>

									<button
										onClick={() =>
											dispatch(
												removeItem({ id: item.id, serveType: item.serveType }),
											)
										}
										className="p-1.5 rounded-full hover:bg-error-container/30 text-on-surface-variant hover:text-error transition-colors">
										<span className="material-symbols-outlined text-lg">
											delete
										</span>
									</button>
								</div>
							))
						)}
					</div>

					{/* Footer */}
					{items.length > 0 && (
						<div className="px-6 py-5 border-t border-outline-variant/30 space-y-4">
							<div className="flex justify-between items-center">
								<span className="text-on-surface-variant font-medium">
									Toplam
								</span>
								<span className="text-2xl font-black text-primary">
									{totalPrice} ₺
								</span>
							</div>
							<button
								onClick={handleConfirm}
								className="w-full py-3 rounded-full bg-primary text-on-primary font-bold text-base hover:opacity-90 transition-opacity">
								Sepeti Onayla
							</button>
						</div>
					)}
				</div>
			)}
		</>
	);
};

export default BasketDrawer;
