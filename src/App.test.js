import { render, screen } from "@testing-library/react";
import App from "./App";

// test("Ekranda selamlar yazar", () => {
//   render(<App />);

//   screen.getByRole("heading", { name: /selamlar/i });
// });

//Test yazarken it veya test metodunu kullan
//test fonksiyonu 2 parametre alır string: testin adı ve fonksiyon:testin yapıldığı fonksiyon

test("Merhaba Dünya başlığı ekrana basılır", () => {
  //1)test edilecek olan bileşeni render et(Sanal(virtual) ortamda render eder) ilk adım

  render(<App />);
  //2) test edilecek olan elementi çağır
  //elementler sanal ortamda oldugu icin document nesnesi yerine screen nesnesi ve getByText,getByRole.. metotları çağır
  const titleElement = screen.getByText("Merhaba Dünya");

  //3 çağrılan elementten beklentimizi söyleriz
  expect(titleElement).toBeInTheDocument();
});
