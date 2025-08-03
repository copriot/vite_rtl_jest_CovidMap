import { BrowserRouter, Route, Routes } from "react-router";
import Detail from "./pages/detail";
import Home from "./pages/home";
import Header from "./components/header";

const App = () => {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/detail/:code" element={<Detail />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
