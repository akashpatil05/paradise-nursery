import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import ProductList from './pages/ProductList'
import Cart from './pages/Cart'
import Header from './components/Header'
import AboutUs from './components/AboutUs'
import './App.css'
import styles from './App.module.css'

function App() {
  return (
    <Router basename="/paradise-nursery/">
      <div className="appContainer">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/products"
            element={
              <>
                <Header />
                <main className={styles.main}>
                  <ProductList />
                </main>
              </>
            }
          />
          <Route
            path="/cart"
            element={
              <>
                <Header />
                <main className={styles.main}>
                  <Cart />
                </main>
              </>
            }
          />
        </Routes>
      </div>
    </Router>
  )
}

export default App
