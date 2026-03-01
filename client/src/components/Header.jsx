import React from 'react'

function Header() {
  return (
    <div className="header">
        <div className="header-title">
            <p>zustand demo</p>  
            <h1>Starter Stor</h1>
        </div>
        <div className="header-buttons">
            <button className='btn'>Shop</button>
            <button className='btn'>Cart 0</button>
        </div>
    </div>
  )
}

export default Header