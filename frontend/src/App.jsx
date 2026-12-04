import { Routes, Route } from 'react-router-dom'
import { useState } from 'react'

import MainLayout from './layouts/MainLayout'
import Home from './pages/Home'
import Products from './pages/Products'
import Cart from './pages/Cart'
import ProductDetail from './pages/ProductDetail'


function App() {

  const [cart, setCart] = useState([])

  const addToCart = (product) => {
    setCart((currentCart) => [
      ...currentCart,
      product,
    ])
  }

  return (
    <MainLayout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products addToCart={addToCart} />} />
        <Route path="/cart" element={<Cart cart={cart} />} />
        <Route path="/products/:id" element={<ProductDetail />} />
      </Routes>
    </MainLayout>
  )
}

export default App