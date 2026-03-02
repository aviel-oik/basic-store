import React from 'react'
import { useCartStore } from '../store/cartStore'

function productsCart() {

    const carts = useCartStore((state) => state.cart)
    const removeFromCart = useCartStore((state) => state.removeFromCart)
    const resetCart = useCartStore((state) => state.resetCart)

    const calculTotalPrice = (carts) => {
        let totalPrice = 0
        for (let i = 0; i < carts.length; i++) {
            totalPrice += carts[i].price
        }
        return totalPrice
    }

  return (
    <div className="products-cart">
        {carts.map((item) => (
            <div className="cart-item" key={item.id}>
                <div className="cart-item-info">
                    <p>{item.category}</p>
                    <h3>{item.name}</h3>
                    <p>{item.price}</p>
                </div>
                <button className='cart-item-btn' onClick={() => removeFromCart(item.id)}>Remove from cart</button>
            </div>
        ))}

        <div className='order-Summary'>
            <h2>Order Summary</h2>
            <p>Total items: {carts.length}</p>
            <p>Total price: ${calculTotalPrice(carts)}</p>
            <button className='clear-cart' onClick={() => resetCart()}>Clear cart</button>
        </div>
        
    </div>
  )
}

export default productsCart