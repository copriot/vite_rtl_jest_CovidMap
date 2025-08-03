import { useState } from "react";

const Button = () => {
  const [isRed, setIsRed] = useState(false);
  return (
    <button
      style={{ background: isRed ? "crimson" : "aqua" }}
      onClick={() => setIsRed(!isRed)}
    >
      {isRed ? "Maviye çevir" : "Kırmızıya çevir"}
    </button>
  );
};

export default Button;
