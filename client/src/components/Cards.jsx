import React from 'react'
import { useEffect } from 'react'
import { use } from 'react'
import { useState } from 'react'

function Cards() {

    const [products, setProducts] = useState([])

    useEffect(() => {
        const fetchProducts = async () => {
            const res = await fetch('http://localhost:3000/api/products')
            const data = await res.json()
            setProducts(data)
        }
        fetchProducts()
    }, [])

  return (
    <div className="cards">
        {products.map((product) => (
            <div className="card" key={product.id}>
                <h3>{product.name}</h3>
                <p>{product.price}</p>
                <button className='btn'>Add to cart</button>
            </div>
        ))}
    </div>
  )
}

export default Cards