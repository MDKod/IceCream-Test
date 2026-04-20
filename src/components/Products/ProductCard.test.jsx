import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useDispatch } from "react-redux";
import ProductCard from "./ProductCard";
import { addItem } from "../../redux/basketSlice";

// Redux dispatch fonksiyonunu mockluyoruz
// Çünkü gerçek Redux store kullanmak yerine testte kontrolü biz sağlamak istiyoruz
jest.mock("react-redux", () => ({
  useDispatch: jest.fn(),
}));

// Redux action creator'ı mockluyoruz
// Böylece addItem çağrılıyor mu ve hangi payload ile çağrılıyor görebiliriz
jest.mock("../../redux/basketSlice", () => ({
  addItem: jest.fn(),
}));

describe("ProductCard Component", () => {
  // dispatch fonksiyonunu mock olarak tutuyoruz
  // böylece "gerçek dispatch çalıştı mı?" kontrol edebiliriz
  const mockDispatch = jest.fn();

  // test boyunca tekrar tekrar kullanacağımız default product verisi
  const defaultProps = {
    id: 1,
    name: "Vanilla Ice Cream",
    description: "Delicious handmade ice cream",
    price: 120,
    image: "test.jpg",
    badge: "Yeni",
    badgeVariant: "primary",
  };

  // userEvent instance (kullanıcı etkileşimini simüle etmek için)
  let user;

  beforeEach(() => {
    // Her testten önce tüm mockları temizliyoruz
    // Böylece testler birbirini etkilemez (isolation sağlanır)
    jest.clearAllMocks();

    // Redux useDispatch çağrıldığında mockDispatch dönmesini sağlıyoruz
    useDispatch.mockReturnValue(mockDispatch);

    // userEvent setup -> click, type vs. simülasyon için gerekli
    user = userEvent.setup();
  });

  it("renders product information correctly", () => {
    // Component DOM'a render edilir
    render(<ProductCard {...defaultProps} />);

    // Ürün adı UI'da doğru render edilmiş mi kontrol edilir
    expect(screen.getByText("Vanilla Ice Cream")).toBeInTheDocument();

    // Açıklama kısmı doğru render edilmiş mi kontrol edilir
    expect(
      screen.getByText("Delicious handmade ice cream")
    ).toBeInTheDocument();

    // Fiyat doğru formatta görünüyor mu kontrol edilir
    expect(screen.getByText("120 ₺")).toBeInTheDocument();

    // Image alt attribute doğru mu kontrol edilir
    // Bu aynı zamanda accessibility testi için de önemlidir
    expect(screen.getByAltText("Vanilla Ice Cream")).toBeInTheDocument();
  });

  it("renders badge when badge prop is provided", () => {
    // badge prop'u varsa UI'da görünmeli
    render(<ProductCard {...defaultProps} />);

    // "Yeni" badge text'i DOM'da var mı kontrol edilir
    expect(screen.getByText("Yeni")).toBeInTheDocument();
  });

  it("does NOT render badge when badge is null", () => {
    // badge null verilirse UI'da görünmemeli
    render(<ProductCard {...defaultProps} badge={null} />);

    // queryByText kullanıyoruz çünkü hata fırlatmaz (negatif test)
    expect(screen.queryByText("Yeni")).not.toBeInTheDocument();
  });

  it("changes selected option when segmented control is clicked", async () => {
    render(<ProductCard {...defaultProps} />);

    // başlangıçta default state: "kulah"

    // Kap butonunu buluyoruz
    const kapButton = screen.getByRole("button", { name: "Kap" });

    // kullanıcı Kap seçeneğine tıklar
    await user.click(kapButton);

    // UI state değişmiş olmalı
    // aktif olan option CSS class ile belli oluyor
    expect(kapButton).toHaveClass("bg-on-surface");
  });

  it("dispatches addItem action with correct payload when add button clicked", async () => {
    render(<ProductCard {...defaultProps} />);

    // Sepete ekleme butonu bulunur
    // icon içeriğine göre aria-label veya role üzerinden seçiliyor
    const addButton = screen.getByRole("button", {
      name: /shopping_cart/i,
    });

    // kullanıcı butona tıklar (ürün sepete eklenmek istenir)
    await user.click(addButton);

    // Redux action creator doğru parametre ile çağrıldı mı kontrol edilir
    // Bu test business logic doğrulamasıdır
    expect(addItem).toHaveBeenCalledWith({
      id: 1,
      name: "Vanilla Ice Cream",
      price: 120,
      image: "test.jpg",
      // default state: kullanıcı hiçbir şey değiştirmediği için "kulah"
      serveType: "kulah",
    });

    // dispatch gerçekten çalıştı mı kontrol edilir
    // yani action Redux'a gönderildi mi
    expect(mockDispatch).toHaveBeenCalled();
  });
});