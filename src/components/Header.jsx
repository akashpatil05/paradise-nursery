import { Link, useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux'
import styles from './Header.module.css'

const Header = () => {
  const location = useLocation()
  const { totalItems } = useSelector((state) => state.cart)

  const isActive = (path) => location.pathname === path

  return (
    <header className={styles.header}>
      <div className={styles.headerContent}>
        <Link to="/" className={styles.logo}>
          🌿 Paradise Nursery
        </Link>

        <nav className={styles.nav}>
          <Link
            to="/"
            className={`${styles.navLink} ${isActive('/') ? styles.active : ''}`}
          >
            Home
          </Link>
          <Link
            to="/products"
            className={`${styles.navLink} ${isActive('/products') ? styles.active : ''}`}
          >
            Plants
          </Link>
          <Link
            to="/cart"
            className={`${styles.navLink} ${isActive('/cart') ? styles.active : ''}`}
          >
            <span className={styles.cartIcon}>
              🛒
              {totalItems > 0 && (
                <span className={styles.cartBadge}>{totalItems}</span>
              )}
            </span>
          </Link>
        </nav>
      </div>
    </header>
  )
}

export default Header
