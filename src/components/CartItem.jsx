import { useDispatch } from 'react-redux'
import { removeItem, updateQuantity } from '../store/cartSlice'
import styles from './CartItem.module.css'

const CartItem = ({ item }) => {
  const dispatch = useDispatch()

  const handleIncrement = () => {
    dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))
  }

  const handleDecrement = () => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))
    } else if (item.quantity === 1) {
      // Remove item when quantity reaches 0
      dispatch(removeItem({ id: item.id }))
    }
  }

  const handleDelete = () => {
    // Ensure item is completely removed from cart
    if (item && item.id) {
      dispatch(removeItem({ id: item.id }))
    }
  }

  const totalForItem = (item.price * item.quantity).toFixed(2)

  return (
    <div className={styles.cartItem}>
      <img src={item.image} alt={item.name} className={styles.image} />

      <div className={styles.details}>
        <h3 className={styles.name}>{item.name}</h3>
        <p className={styles.unitPrice}>Unit Price: ${item.price.toFixed(2)}</p>
        <p className={styles.totalPrice}>Total: ${totalForItem}</p>

        <div className={styles.quantityControl}>
          <button
            className={styles.quantityBtn}
            onClick={handleDecrement}
            disabled={item.quantity <= 1}
          >
            −
          </button>
          <span className={styles.quantity}>{item.quantity}</span>
          <button className={styles.quantityBtn} onClick={handleIncrement}>
            +
          </button>
        </div>

        <button className={styles.deleteBtn} onClick={handleDelete}>
          Delete
        </button>
      </div>
    </div>
  )
}

export default CartItem
