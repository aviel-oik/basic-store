import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useCartStore } from '../store/cartStore'

function Header() {

  const navigate = useNavigate()
  const cart = useCartStore((state) => state.cart)
  
  return (
    <div className="header">
        <div className="header-title">
            <p>zustand demo</p>  
            <h1>Starter Stor</h1>
        </div>
        <div className="header-buttons">
            <button className='btn' onClick={() => navigate('/')}>Shop</button>
            <button className='btn' onClick={() => navigate('/cart')}>Cart: {cart.length}</button>
        </div>
    </div>
  )
}

export default Header