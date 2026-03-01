import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Shop from './pages/shop'
import Cart from './pages/cart'

function App() {

  return (
    <div className="App">
      <BrowserRouter>
          <Routes>
            <Route path='/' element={<Shop />} />
            <Route path='/cart' element={<Cart />} />
          </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
