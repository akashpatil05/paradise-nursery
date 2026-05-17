import ProductCard from '../components/ProductCard'
import styles from './ProductList.module.css'

const ProductList = () => {
  const products = {
    'Low Light Plants': [
      {
        id: 1,
        name: 'Pothos',
        price: 12.99,
        description: 'Easy-to-grow vine with heart-shaped leaves',
        image: 'https://images.unsplash.com/photo-1611076857029-c7c5a4dfe2a8?w=400&h=300&fit=crop',
      },
      {
        id: 2,
        name: 'Snake Plant',
        price: 15.99,
        description: 'Tolerates low light and irregular watering',
        image: 'https://images.unsplash.com/photo-1612192088666-8d976e50f867?w=400&h=300&fit=crop',
      },
      {
        id: 3,
        name: 'Peace Lily',
        price: 18.99,
        description: 'Beautiful white flowers, purifies air naturally',
        image: 'https://images.unsplash.com/photo-1577802622907-12cd437a456b?w=400&h=300&fit=crop',
      },
      {
        id: 4,
        name: 'Philodendron',
        price: 14.99,
        description: 'Heart-shaped leaves, very forgiving plant',
        image: 'https://images.unsplash.com/photo-1611076857029-c7c5a4dfe2a8?w=400&h=300&fit=crop',
      },
      {
        id: 5,
        name: 'ZZ Plant',
        price: 19.99,
        description: 'Nearly indestructible, glossy foliage',
        image: 'https://images.unsplash.com/photo-1578500494198-246f612d03b3?w=400&h=300&fit=crop',
      },
      {
        id: 6,
        name: 'Cast Iron Plant',
        price: 16.99,
        description: 'Named for its durability and strength',
        image: 'https://images.unsplash.com/photo-1567359781514-3b963c4b04d6?w=400&h=300&fit=crop',
      },
    ],
    'Tropical Plants': [
      {
        id: 7,
        name: 'Monstera Deliciosa',
        price: 29.99,
        description: 'Large, dramatic leaves with unique fenestrations',
        image: 'https://images.unsplash.com/photo-1614876795300-4ac9b04dc798?w=400&h=300&fit=crop',
      },
      {
        id: 8,
        name: 'Bird of Paradise',
        price: 24.99,
        description: 'Stunning orange and blue flowers',
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
      },
      {
        id: 9,
        name: 'Hibiscus',
        price: 19.99,
        description: 'Vibrant colorful blooms, tropical beauty',
        image: 'https://images.unsplash.com/photo-1549011515-e7d3b26e42ca?w=400&h=300&fit=crop',
      },
      {
        id: 10,
        name: 'Anthurium',
        price: 22.99,
        description: 'Red heart-shaped flowers, elegant appearance',
        image: 'https://images.unsplash.com/photo-1613449186657-a7d9c1b2d3f5?w=400&h=300&fit=crop',
      },
      {
        id: 11,
        name: 'Fern Mixed',
        price: 17.99,
        description: 'Delicate, feathery fronds add softness',
        image: 'https://images.unsplash.com/photo-1521318898602-48416daf025d?w=400&h=300&fit=crop',
      },
      {
        id: 12,
        name: 'Orchid',
        price: 25.99,
        description: 'Exotic flowers, symbol of elegance',
        image: 'https://images.unsplash.com/photo-1558603420-b4a2fb6f1e4f?w=400&h=300&fit=crop',
      },
    ],
    'Succulents & Cacti': [
      {
        id: 13,
        name: 'Aloe Vera',
        price: 11.99,
        description: 'Medicinal succulent, drought-tolerant',
        image: 'https://images.unsplash.com/photo-1583519504494-c012fad1cfba?w=400&h=300&fit=crop',
      },
      {
        id: 14,
        name: 'Jade Plant',
        price: 13.99,
        description: 'Thick leaves, resembles small tree',
        image: 'https://images.unsplash.com/photo-1593155622872-917f6b54b56b?w=400&h=300&fit=crop',
      },
      {
        id: 15,
        name: 'Echeveria',
        price: 9.99,
        description: 'Beautiful rosette shape, colorful leaves',
        image: 'https://images.unsplash.com/photo-1612032782955-351a64ac8fdf?w=400&h=300&fit=crop',
      },
      {
        id: 16,
        name: 'Saguaro Cactus',
        price: 16.99,
        description: 'Classic desert cactus, iconic shape',
        image: 'https://images.unsplash.com/photo-1483762331261-14a9be4d36bb?w=400&h=300&fit=crop',
      },
      {
        id: 17,
        name: 'String of Pearls',
        price: 14.99,
        description: 'Trailing succulent with pearl-like leaves',
        image: 'https://images.unsplash.com/photo-1612272225890-33ec1eea4fa0?w=400&h=300&fit=crop',
      },
      {
        id: 18,
        name: 'Lithops',
        price: 10.99,
        description: 'Unique living stone appearance',
        image: 'https://images.unsplash.com/photo-1578771271581-36b4ae39d4f6?w=400&h=300&fit=crop',
      },
    ],
  }

  return (
    <div className={styles.productList}>
      <h1 className={styles.pageTitle}>🌱 Our Plant Collection</h1>
      <p className={styles.pageDescription}>
        Browse our carefully curated selection of beautiful houseplants
      </p>

      {Object.entries(products).map(([category, plants]) => (
        <section key={category} className={styles.section}>
          <h2 className={styles.categoryTitle}>{category}</h2>
          <div className={styles.grid}>
            {plants.map((plant) => (
              <ProductCard key={plant.id} plant={plant} />
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}

export default ProductList
