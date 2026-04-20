import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useDispatch, useSelector } from "react-redux";
import BasketDrawer from "./BasketDrawer";

import {
	clearBasket,
	decreaseQuantity,
	increaseQuantity,
	removeItem,
} from "../../redux/basketSlice";

// Redux hooks mocklanıyor
// Çünkü gerçek store yerine testte kontrollü veri kullanıyoruz
jest.mock("react-redux", () => ({
	useSelector: jest.fn(),
	useDispatch: jest.fn(),
}));

// Redux action'ları mocklanıyor
// Böylece hangi action çağrıldı görebiliriz
jest.mock("../../redux/basketSlice", () => ({
	clearBasket: jest.fn(),
	increaseQuantity: jest.fn(),
	decreaseQuantity: jest.fn(),
	removeItem: jest.fn(),
	// selectors used by component - export named functions so tests can reference their .name
	selectTotalQuantity: function selectTotalQuantity() {},
	selectTotalPrice: function selectTotalPrice() {},
}));

describe("BasketDrawer Component", () => {
	const mockDispatch = jest.fn();
	let user;

	beforeEach(() => {
		// Her test öncesi mockları temizliyoruz
		jest.clearAllMocks();

		// Redux dispatch mock olarak set ediliyor
		useDispatch.mockReturnValue(mockDispatch);

		// userEvent setup (kullanıcı interaction simulation)
		user = userEvent.setup();
	});

	it("renders empty basket state when no items exist", () => {
		// Redux state boş sepet döndürüyor
		useSelector.mockImplementation((selector) => {
			if (selector.name === "selectTotalQuantity") return 0;
			if (selector.name === "selectTotalPrice") return 0;
			return [];
		});

		render(<BasketDrawer isOpen={true} onClose={jest.fn()} />);

		// Empty state mesajı render edilmeli
		expect(screen.getByText("Sepetiniz boş")).toBeInTheDocument();
	});

	it("renders basket items correctly", () => {
		// Fake item data
		useSelector.mockImplementation((selector) => {
			if (selector.name === "selectTotalQuantity") return 2;
			if (selector.name === "selectTotalPrice") return 200;
			return [
				{
					id: 1,
					name: "Vanilla Ice Cream",
					price: 100,
					image: "test.jpg",
					serveType: "kulah",
					quantity: 1,
				},
			];
		});

		render(<BasketDrawer isOpen={true} onClose={jest.fn()} />);

		// ürün adı görünmeli
		expect(screen.getByText("Vanilla Ice Cream")).toBeInTheDocument();

		// fiyat görünmeli
		expect(screen.getByText("100 ₺")).toBeInTheDocument();

		// serve type label dönüşümü kontrolü
		expect(screen.getByText("Külah")).toBeInTheDocument();
	});

	it("calls increaseQuantity when + button clicked", async () => {
		useSelector.mockImplementation((selector) => {
			if (selector.name === "selectTotalQuantity") return 1;
			if (selector.name === "selectTotalPrice") return 100;
			return [
				{
					id: 1,
					name: "Ice Cream",
					price: 100,
					image: "test.jpg",
					serveType: "kulah",
					quantity: 1,
				},
			];
		});

		render(<BasketDrawer isOpen={true} onClose={jest.fn()} />);

		// "+" butonu bulunur
		const plusButton = screen.getByText("+");

		// kullanıcı click yapar
		await user.click(plusButton);

		// increaseQuantity action çağrıldı mı
		expect(increaseQuantity).toHaveBeenCalledWith({
			id: 1,
			serveType: "kulah",
		});

		// dispatch çalıştı mı
		expect(mockDispatch).toHaveBeenCalled();
	});

	it("calls decreaseQuantity when - button clicked", async () => {
		useSelector.mockImplementation((selector) => {
			if (selector.name === "selectTotalQuantity") return 1;
			if (selector.name === "selectTotalPrice") return 100;
			return [
				{
					id: 1,
					name: "Ice Cream",
					price: 100,
					image: "test.jpg",
					serveType: "kulah",
					quantity: 2,
				},
			];
		});

		render(<BasketDrawer isOpen={true} onClose={jest.fn()} />);

		// "-" butonu bulunur
		const minusButton = screen.getByText("−");

		// kullanıcı click yapar
		await user.click(minusButton);

		// decreaseQuantity action çağrıldı mı
		expect(decreaseQuantity).toHaveBeenCalledWith({
			id: 1,
			serveType: "kulah",
		});

		expect(mockDispatch).toHaveBeenCalled();
	});

	it("calls removeItem when delete button clicked", async () => {
		useSelector.mockImplementation((selector) => {
			if (selector.name === "selectTotalQuantity") return 1;
			if (selector.name === "selectTotalPrice") return 100;
			return [
				{
					id: 1,
					name: "Ice Cream",
					price: 100,
					image: "test.jpg",
					serveType: "kulah",
					quantity: 1,
				},
			];
		});

		render(<BasketDrawer isOpen={true} onClose={jest.fn()} />);

		// delete butonu bulunur (icon üzerinden)
		const deleteButton = screen.getByText("delete");

		// kullanıcı silme işlemi yapar
		await user.click(deleteButton);

		// removeItem action çağrıldı mı
		expect(removeItem).toHaveBeenCalledWith({
			id: 1,
			serveType: "kulah",
		});

		expect(mockDispatch).toHaveBeenCalled();
	});

	it("calls clearBasket and onClose when confirm button clicked", async () => {
		const mockClose = jest.fn();

		useSelector.mockImplementation((selector) => {
			if (selector.name === "selectTotalQuantity") return 2;
			if (selector.name === "selectTotalPrice") return 200;
			return [
				{
					id: 1,
					name: "Ice Cream",
					price: 100,
					image: "test.jpg",
					serveType: "kulah",
					quantity: 1,
				},
			];
		});

		render(<BasketDrawer isOpen={true} onClose={mockClose} />);

		// "Sepeti Onayla" butonu
		const confirmButton = screen.getByText("Sepeti Onayla");

		// kullanıcı tıklar
		await user.click(confirmButton);

		// basket temizlenmeli
		expect(clearBasket).toHaveBeenCalled();

		// drawer kapanmalı
		expect(mockClose).toHaveBeenCalled();
	});

	it("does not render drawer when isOpen is false", () => {
		useSelector.mockReturnValue([]);

		render(<BasketDrawer isOpen={false} onClose={jest.fn()} />);

		// drawer DOM'da olmamalı
		expect(screen.queryByText("Sepetiniz boş")).not.toBeInTheDocument();
	});
});
