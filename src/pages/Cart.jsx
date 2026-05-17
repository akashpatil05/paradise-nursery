import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import CartItem from '../components/CartItem'
import styles from './Cart.module.css'

const Cart = () => {
  const { items, totalItems, totalPrice } = useSelector((state) => state.cart)

  // Function to calculate total amount across all items
  const calculateTotalAmount = () => {
    return items.reduce((total, item) => {
      return total + (item.price * item.quantity)
    }, 0).toFixed(2)
  }

  const displayTotal = calculateTotalAmount()

  return (
    <div className={styles.cart}>
      <h1 className={styles.pageTitle}>🛒 Shopping Cart</h1>
      <p className={styles.pageSubtitle}>Review your selected plants</p>

      {items.length === 0 ? (
        <div className={styles.emptyCart}>
          <div className={styles.emptyCartIcon}>🌱</div>
          <p className={styles.emptyCartText}>Your cart is empty</p>
          <Link to="/products" className={styles.continueBtn}>
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className={styles.cartContent}>
          <div className={styles.itemsList}>
            {items.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>

          <div className={styles.summary}>
            <h2 className={styles.summaryTitle}>Order Summary</h2>

            <div className={styles.summaryItem}>
              <span className={styles.summaryLabel}>Total Items:</span>
              <span className={styles.summaryValue}>{totalItems}</span>
            </div>

            <div className={styles.summaryItem}>
              <span className={styles.summaryLabel}>Items in Cart:</span>
              <span className={styles.summaryValue}>{items.length}</span>
            </div>

            <div className={styles.totalCost}>
              <span>Total Cost:</span>
              <span>${displayTotal}</span>
            </div>

            <div className={styles.buttons}>
              <Link to="/products" className={styles.continueBtn}>
                Continue Shopping
              </Link>
              <button className={styles.checkoutBtn}>
                Checkout
                <div className={styles.comingSoon}>(Coming Soon)</div>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Cart
