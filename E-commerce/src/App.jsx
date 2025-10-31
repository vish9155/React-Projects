import { BrowserRouter, Route, Routes } from "react-router"
import NavBar from "./NavBar"
import Products from "./redux/Products"
import CartListing from "./redux/CartListig"
export default function App() {
  return (
    <>
      <BrowserRouter>
        <NavBar />
        <Routes>
          <Route path="/" element={<Products />} />
          <Route path="/login" element={<h1>hello</h1>} />
          <Route path="/cart" element={<CartListing />} />
        </Routes>

      </BrowserRouter>

    </>
  )
}