import React from 'react'
import { useNavigate } from 'react-router-dom'

function Header() {

  const navigate = useNavigate()
  
  return (
    <div className="header">
        <div className="header-title">
            <p>zustand demo</p>  
            <h1>Starter Stor</h1>
        </div>
        <div className="header-buttons">
            <button className='btn' onClick={() => navigate('/')}>Shop</button>
            <button className='btn' onClick={() => navigate('/cart')}>Cart 0</button>
        </div>
    </div>
  )
}

export default Header