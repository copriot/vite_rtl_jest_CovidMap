import { fireEvent, render, screen } from "@testing-library/react";
import Button from ".";

test("Butona tıklanma olayında renk ve yazı değişir", () => {
  //test edilecek bileşeni render et
  render(<Button />);
  //button elementini çağır
  const button = screen.getByRole("button");
  //renk crimson mu
  expect(button).toHaveStyle({ background: "aqua" });
  //yazı "Maviye çevir" mi
  expect(button).toHaveTextContent("Kırmızıya çevir");
  // butona tıklanma olayı
  fireEvent.click(button);
  //renk aqua oldu mu
  expect(button).toHaveStyle({ background: "crimson" });
  //text "Kırmızıya çevir" oldu mu
  expect(button).toHaveTextContent("Maviye çevir");
  //butona tıklanma olayı
  fireEvent.click(button);
  //renk crimson oldu mu
  expect(button).toHaveStyle({ background: "aqua" });
  //text "Maviye Çevir" oldu mu
  expect(button).toHaveTextContent("Kırmızıya çevir");
});
