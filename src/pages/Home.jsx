import { Link } from 'react-router-dom'
import AboutUs from '../components/AboutUs'
import styles from './Home.module.css'

const Home = () => {
  return (
    <div className={styles.home}>
      <div className={styles.container}>
        <h1 className={styles.companyName}>Welcome to Paradise Nursery 🌿</h1>
        <p className={styles.tagline}>Bring Nature Home</p>
        <div>
          <AboutUs />
        </div>
        <Link to="/products" className={styles.getStartedBtn}>
          Get Started
        </Link>
      </div>
    </div>
  )
}

export default Home
