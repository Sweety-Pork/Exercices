import { BrowserRouter, Route, Routes } from "react-router-dom";
import Header from "./Header";
import ProductPage from "./ProductPage";
import Cart from "./Cart";

export default function App() {
  return (
    <>
      <BrowserRouter>
        <Header></Header>
        <Routes>

          <Route path={'/'} element={<ProductPage />}> </Route>

          <Route path={'/cart'} element={<Cart/>}> </Route>

        </Routes>
      </BrowserRouter>
    </>
  );
}