
import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ShopCategory from './Pages/ShopCategory';
import Product from './Pages/Product';
import Shop from './Pages/Shop';
import Cart from './Pages/Cart';
import Loginpage from './Pages/Loginpage/Loginpage';
import Registerpage from './Pages/Registerpage/Registerpage';
import ProductDisplay from './components/ProductDisplay/ProductDisplay';
import Latestc from './Pages/Latestc';
import Checkout from './components/Checkout/Checkout';
import Men from './Pages/men';
import Women from './Pages/women';
import Kid from './Pages/kid';
import OrderSummaryPage from './components/OrderSummaryPage/OrderSummaryPage';

function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path='/shop' element={<Shop />} />
          <Route path='product' element={<Product />}>
            <Route path=':productId' element={<Product />} />
          </Route>
          <Route path='/cart' element={<Cart />} />
          <Route path='/' element={<Loginpage />} />
          <Route path='/register' element={<Registerpage />} />
          <Route path='/latest' element={<Latestc />} />
          <Route path='/ProductDisplay' element={<ProductDisplay />} />
          <Route path='/checkout' element={<Checkout />} />
          <Route path="/shop-category/:category" element={<ShopCategory />} />
          <Route path="/mens" element={<Men />} />
          <Route path="/womens" element={<Women />} />
          <Route path="/kids" element={<Kid />} />
          <Route path="/order" element={<OrderSummaryPage />} />
     </Routes>
      </BrowserRouter>

    </div>
  );

}

export default App
