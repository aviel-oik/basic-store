import React from 'react'
import Header from '../components/Header'
import Cards from '../components/Cards'

function Shop() {
  return (
    <div>
      <Header />
      <h2 className="second-title">Products: </h2>
      <Cards />
    </div>
  )
}

export default Shop