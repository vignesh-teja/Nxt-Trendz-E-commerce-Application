// Write your code here
import CartContext from '../../context/CartContext'
import './index.css'

const CartSummary = () => (
  <CartContext.Consumer>
    {value => {
      const {cartList} = value
      const cartItemsCount = cartList.length
      const cartItemTotal = cartList.reduce(
        (acc, each) => acc + each.quantity * each.price,
        0,
      )
      return (
        <div className="cart-summary-container">
          <h1 className="total-heading">
            Order Total:
            <span className="total-amount">{cartItemTotal}</span>
          </h1>
          <p className="cart-items-count">{cartItemsCount} items in cart</p>
          <button className="check-out-btn" type="button">
            Checkout
          </button>
        </div>
      )
    }}
  </CartContext.Consumer>
)

export default CartSummary
