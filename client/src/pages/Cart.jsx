import React from 'react'
import Header from "../components/Header"
import ProductsCart from '../components/productsCart'

function Cart() {
  return (
    <div>
      <Header />
      <h2 className="second-title">Cart: </h2>
      <ProductsCart />
    </div>
  )
}

export default Cart