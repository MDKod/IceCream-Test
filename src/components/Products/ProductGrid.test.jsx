import { render, screen, fireEvent } from "@testing-library/react";

// Test edeceğimiz component
import ProductGrid from "./ProductGrid";

// useProducts hook'unu mockluyoruz
// çünkü gerçek API çağrısı yapmak istemiyoruz (test yavaşlar + bağımlılık olur)
// factory mock: orijinal modül hiç yüklenmiyor → import.meta.env parse sorunu çıkmaz
jest.mock("../../hooks/useProducts", () => ({
	__esModule: true,
	default: jest.fn(),
}));

// ProductCard component’ini de mockluyoruz
// amaç: sadece ProductGrid’in davranışını test etmek
// ProductCard iç logic test dışında kalır
jest.mock("./ProductCard", () => (props) => (
	<div data-testid="product-card">
		{props.name}
	</div>
));

// Mocklanan hook’u import ediyoruz
import useProducts from "../../hooks/useProducts";

describe("ProductGrid Component", () => {
	// Her testten sonra mockları temizle
	// Böylece testler birbirini etkilemez
	afterEach(() => {
		jest.clearAllMocks();
	});

	it("loading state doğru render edilir", () => {
		// Hook'u loading durumuna sokuyoruz
		useProducts.mockReturnValue({
			products: [],
			loading: true,
			error: null,
		});

		render(<ProductGrid />);

		// Component ekrana basıldı mı kontrol ediyoruz
		expect(screen.getByText(/Butik Tatlarımız/i)).toBeInTheDocument();
	});

	it("error state doğru render edilir", () => {
		// API hata verdiği senaryo
		useProducts.mockReturnValue({
			products: [],
			loading: false,
			error: "Server error",
		});

		render(<ProductGrid />);

		// Kullanıcıya hata mesajı gösteriliyor mu?
		expect(screen.getByText(/Ürünler yüklenemedi/i)).toBeInTheDocument();

		// API’den gelen hata text’i ekranda mı?
		expect(screen.getByText("Server error")).toBeInTheDocument();
	});

	it("ürünler doğru render edilir", () => {
		// API başarılı veri döndürüyor
		useProducts.mockReturnValue({
			products: [
				{ id: 1, name: "Klasik Kek", category: "Klasik" },
				{ id: 2, name: "Meyveli Pasta", category: "Meyveli" },
			],
			loading: false,
			error: null,
		});

		render(<ProductGrid />);

		// ProductCard kaç kere render edilmiş kontrolü
		expect(screen.getAllByTestId("product-card")).toHaveLength(2);
	});

	it("filter butonları çalışır", () => {
		// filtreleme test verisi
		useProducts.mockReturnValue({
			products: [
				{ id: 1, name: "Klasik Kek", category: "Klasik" },
				{ id: 2, name: "Vegan Brownie", category: "Vegan" },
			],
			loading: false,
			error: null,
		});

		render(<ProductGrid />);

		// Vegan butonuna tıklıyoruz
		fireEvent.click(screen.getByText("Vegan"));

		// Sadece vegan ürün ekranda mı?
		expect(screen.getByText("Vegan Brownie")).toBeInTheDocument();
	});

	it("boş kategori mesajı gösterilir", () => {
		// sadece Klasik ürün var
		useProducts.mockReturnValue({
			products: [
				{ id: 1, name: "Klasik Kek", category: "Klasik" },
			],
			loading: false,
			error: null,
		});

		render(<ProductGrid />);

		// Vegan filtresine tıklıyoruz
		fireEvent.click(screen.getByText("Vegan"));

		// Filtre sonucu boşsa kullanıcıya mesaj gösterilmeli
		expect(
			screen.getByText(/Bu kategoride ürün bulunamadı/i),
		).toBeInTheDocument();
	});
});