import { useDispatch, useSelector } from 'react-redux'
import { addToCart } from '../store/cartSlice'
import styles from './ProductCard.module.css'
import { useState, useEffect } from 'react'

const ProductCard = ({ plant }) => {
  const dispatch = useDispatch()
  const cartItems = useSelector((state) => state.cart.items)
  const [isAdded, setIsAdded] = useState(false)

  useEffect(() => {
    const itemExists = cartItems.some((item) => item.id === plant.id)
    setIsAdded(itemExists)
  }, [cartItems, plant.id])

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        id: plant.id,
        name: plant.name,
        price: plant.price,
        image: plant.image,
      })
    )
  }

  return (
    <div className={styles.card}>
      <div className={styles.imageWrapper}>
        <img
          src={plant.image}
          alt={plant.name}
          className={styles.image}
        />
      </div>
      <div className={styles.content}>
        <h3 className={styles.name}>{plant.name}</h3>
        <p className={styles.description}>{plant.description}</p>
        <div className={styles.price}>${plant.price.toFixed(2)}</div>
        <button
          className={styles.button}
          onClick={handleAddToCart}
          disabled={isAdded}
        >
          {isAdded ? 'Added to Cart' : 'Add to Cart'}
        </button>
      </div>
    </div>
  )
}

export default ProductCard
