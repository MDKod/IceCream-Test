import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useSelector } from "react-redux";
import Header from "./Header";

// react-redux useSelector mocklanıyor
// çünkü gerçek store yerine testte kontrollü veri döndürüyoruz
jest.mock("react-redux", () => ({
  useSelector: jest.fn(),
}));

describe("Header Component", () => {
  // basket açma fonksiyonunu mockluyoruz
  const mockOnOpenBasket = jest.fn();

  // userEvent instance'ı (her testte yeniden oluşturulacak)
  let user;

  beforeEach(() => {
    // her testten önce mockları temizler
    jest.clearAllMocks();

    // Redux state default olarak 0 (sepette ürün yok)
    useSelector.mockReturnValue(0);

    // userEvent setup (kullanıcı etkileşimi simülasyonu)
    user = userEvent.setup();
  });

  it("renders header title correctly", () => {
    // component render edilir
    render(<Header onOpenBasket={mockOnOpenBasket} />);

    // başlık DOM'da var mı kontrol edilir
    expect(
      screen.getByText("The Artisanal Churn")
    ).toBeInTheDocument();
  });

  it("renders all desktop navigation links", () => {
    render(<Header onOpenBasket={mockOnOpenBasket} />);

    // beklenen navigation linkleri listelenir
    const links = ["Mağaza", "Hakkımızda", "Blog", "İletişim"];

    // her link DOM'da var mı kontrol edilir
    links.forEach((text) => {
      expect(screen.getByText(text)).toBeInTheDocument();
    });
  });

  it("calls onOpenBasket when basket button is clicked", async () => {
    render(<Header onOpenBasket={mockOnOpenBasket} />);

    // basket butonu role + aria-label ile seçilir
    const basketButton = screen.getByRole("button", {
      name: "shopping_bag",
    });

    // kullanıcı click yapar
    await user.click(basketButton);

    // fonksiyon çağrıldı mı kontrol edilir
    expect(mockOnOpenBasket).toHaveBeenCalledTimes(1);
  });

  it("shows basket quantity badge when quantity > 0", () => {
    // Redux state 5 olarak mocklanır
    useSelector.mockReturnValue(5);

    render(<Header onOpenBasket={mockOnOpenBasket} />);

    // badge içinde 5 görünmeli
    expect(screen.getByText("5")).toBeInTheDocument();
  });

  it("does NOT show basket badge when quantity is 0", () => {
    // Redux state 0 olarak mocklanır
    useSelector.mockReturnValue(0);

    render(<Header onOpenBasket={mockOnOpenBasket} />);

    // 0 UI'da render edilmemeli
    expect(screen.queryByText("0")).not.toBeInTheDocument();
  });

  it("toggles mobile menu open and close", async () => {
    render(<Header onOpenBasket={mockOnOpenBasket} />);

    // hamburger menu butonu bulunur
    const menuButton = screen.getByRole("button", {
      name: /Menüyü aç\/kapat/i,
    });

    // menu açılır (click)
    await user.click(menuButton);

    // icon "close" olmalı
    expect(menuButton).toHaveTextContent("close");

    // menu kapanır (tekrar click)
    await user.click(menuButton);

    // tekrar "menu" iconu gelmeli
    expect(menuButton).toHaveTextContent("menu");
  });

  it("highlights active link in mobile menu", async () => {
    render(<Header onOpenBasket={mockOnOpenBasket} />);

    // mobile menu açılır
    const menuButton = screen.getByRole("button", {
      name: /Menüyü aç\/kapat/i,
    });

    await user.click(menuButton);

    // mobile menu container alınır
    const mobileMenu = screen.getByTestId("mobile-menu");

    // mobile menu içindeki "Mağaza" linki seçilir
    const mobileShopLink = within(mobileMenu).getByText("Mağaza");

    // aktif class doğru mu kontrol edilir
    expect(mobileShopLink).toHaveClass("text-primary");
  });
});