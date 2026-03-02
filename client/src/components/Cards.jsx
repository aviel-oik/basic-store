import React from 'react'
import { useEffect } from 'react'
import { use } from 'react'
import { useState } from 'react'
import { useCartStore } from '../store/cartStore'

function Cards() {

    const [products, setProducts] = useState([])
    const cart = useCartStore((state) => state.cart)
    const addToCart = useCartStore((state) => state.addToCart)
    const removeFromCart = useCartStore((state) => state.removeFromCart)


    const isInCart = (productId) => {
        return cart.some((item) => item.id === productId)
    }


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
                <p>{product.image}</p>
                <p>{product.category}</p>
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <p>{product.price}</p>
                <div className="card-cart">
                    <p>{isInCart(product.id) ? "In cart" : "Not in cart"}</p>
                    <button className='btn' onClick={() => isInCart(product.id) ? removeFromCart(product.id) : addToCart(product)}>{isInCart(product.id) ? "Remove from cart" : "Add to cart"}</button>
                </div>
            </div>
        ))}
    </div>
  )
}

export default Cards