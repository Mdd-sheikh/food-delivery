import React, { useContext } from 'react'
import './Cart.css'
import { Context } from '../../Context/StoreContext'





const Cart = () => {
  const { cartItem, removeFromCart, food_list ,url} = useContext(Context)
  return (
    <>
      <div className='cart'>
        <div className="cart-items">
          <div className="cart-items-title">
            <p>Items</p>
            <p>Title</p>
            <p>Price</p>
            <p>Quantity</p>
            <p>Total</p>
            <p>Remove</p>
          </div>
          <br />
          <hr />
          {food_list.map((item, index) => {
            if (cartItem[item._id] > 0) {
              return (
                <>
                  <div className="cart-items-title cart-items-item">
                    <img src={url+"/images/"+item.image} alt="" />
                    <p>{item.name}</p>
                    <p>${item.price}</p>
                    <p>{cartItem[item._id]}</p>
                    <p>${item.price * cartItem[item._id]}</p>
                    <p onClick={() => removeFromCart(item._id)} className='cross'>X</p>




                  </div>
                  <hr />
                </>
              )
            }
          })}
        </div>
      </div>
      <div className="cart-bottom">
        <div className="cart-total">
          <h2>Cart-Totals</h2>
          <div className="cart-total-detail">
            <p>SubTotal</p>
            <p>{0}</p>
          </div>
          <hr />
          <div className="cart-total-detail">
            <p>Delivery Fee</p>
            <p>{2}</p>
          </div>
          <hr />
          <div className="cart-total-detail">
            <b>Total</b>
            <b>{0}</b>
          </div>
          <button>Proceed to checkout</button>
        </div>
        <div className="promo-code">
          <div>
            <p>if you have a promo code , Enter it here</p>
            <div className="car-pomocode-input">
              <input type="text"  placeholder='promo code'/>
              <button>submit</button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Cart;