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
    setCart((currentCart) => {
      const existingProduct = currentCart.find(
        (item) => item.id === product.id
      )

      if (existingProduct) {
        return currentCart.map((item) =>
          item.id === product.id ? {
            ...item,
            quantity: item.quantity + 1,
          } : item
        )
      }

      return [
        ...currentCart,
        {
          ...product,
          quantity: 1
        },
      ]
    })
  }

  //incrementar cart
  const increaseQuantity = (productId) => {
    setCart((currentCart) =>
      currentCart.map((item) =>
        item.id === productId
          ? {
            ...item,
            quantity: item.quantity += 1
          }
          : item
      )
    )
  }

  //decrementar cart
  const decreaseQuantity = (producId) => {
    setCart((currentCart) =>
      currentCart.map((item) =>
        item.id === producId && item.quantity > 1
          ? {
            ...item,
            quantity: item.quantity += 1,
          }
          : item
      )
    )
  }

  //eliminar del cart
  const removeFromCart = (producId) => {
    setCart((currentCart) =>
      currentCart.filter((item) => item.id !== producId)
    )
  }

  //total Cart
  const cartCount = cart.reduce(
    (total, product) => total + product.quantity,
    0
  )


  return (
    <MainLayout cartCount={cartCount}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products addToCart={addToCart} />} />
        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              increaseQuantity={increaseQuantity}
              decreaseQuantity={decreaseQuantity}
              removeFromCart={removeFromCart}
            />
          }

        />
        <Route path="/products/:id" element={<ProductDetail />} />
      </Routes>
    </MainLayout>
  )
}

export default App