# Paradise Nursery - Online Houseplant Shopping Application

Paradise Nursery is a modern, responsive e-commerce web application designed for browsing and purchasing beautiful houseplants. The application provides an intuitive user interface for discovering plants, managing shopping carts, and completing purchases.

## Features

### 🌿 Landing Page
- Eye-catching background image
- Company information and branding
- "Get Started" button to browse products
- Professional company name and tagline

### 🌱 Product Listing Page
- Browse 18+ unique houseplants organized into 3+ categories
- Each plant displays:
  - Beautiful thumbnail image
  - Plant name
  - Price
  - "Add to Cart" button
- Category-based organization for easy browsing
- Navigation header with cart icon showing item count
- Responsive grid layout

### 🛒 Shopping Cart Page
- View all items in cart with details:
  - Plant thumbnail and name
  - Unit price
  - Quantity
  - Total cost per item type
- **Cart Management:**
  - Increase/decrease quantity buttons
  - Delete item button
  - Real-time cart total updates
  - Dynamic cart icon updates
- **Navigation:**
  - "Continue Shopping" button to return to products
  - "Checkout" button (Coming Soon)

### 🎨 Header/Navigation
- Displays on both Product and Cart pages
- Shopping cart icon with dynamic item count
- Navigation links to all three pages (Home, Plants, Cart)

## Technology Stack

- **Frontend Framework:** React 18.2.0
- **State Management:** Redux Toolkit with Redux Persist
- **Routing:** React Router v6
- **Build Tool:** Vite
- **Styling:** CSS Modules
- **Deployment:** GitHub Pages

## Project Structure

```
paradise-nursery/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── ProductCard.jsx
│   │   ├── CartItem.jsx
│   │   └── styles/
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── ProductList.jsx
│   │   └── Cart.jsx
│   ├── store/
│   │   ├── store.js
│   │   ├── cartSlice.js
│   │   └── productsSlice.js
│   ├── styles/
│   │   └── *.module.css
│   ├── App.jsx
│   ├── App.module.css
│   ├── main.jsx
│   └── index.css
├── public/
│   └── images/
├── index.html
├── vite.config.js
└── package.json
```

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/YOUR_USERNAME/paradise-nursery.git
   cd paradise-nursery
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:5173/paradise-nursery](http://localhost:5173/paradise-nursery) in your browser

## Building for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` directory.

## Deployment

The application is deployed using GitHub Pages:

```bash
npm run deploy
```

Update the `homepage` field in `package.json` with your GitHub repository URL.

## Product Categories

The application features houseplants in the following categories:
- **Low Light Plants:** Perfect for offices and bedrooms
- **Tropical Plants:** Vibrant and lush greenery
- **Succulents & Cacti:** Low maintenance, unique designs

## Plant Database

Each plant includes:
- Unique ID
- Name
- Category
- Price
- Description
- Image URL

## Redux State Management

### Store Structure

```
{
  cart: {
    items: [],
    totalItems: 0,
    totalPrice: 0
  },
  products: {
    allProducts: [],
    loading: false,
    error: null
  }
}
```

### Redux Slices

- **cartSlice.js:** Manages cart operations (add, remove, update quantity)
- **productsSlice.js:** Manages product data

## Usage

### Adding Items to Cart
1. Browse the product listing page
2. Click "Add to Cart" on any plant
3. The cart icon will update in the header
4. The button will become disabled to prevent duplicate adds

### Managing Cart
1. Navigate to the shopping cart page
2. Use the increase/decrease buttons to adjust quantities
3. Click delete to remove items
4. View the total cost at the bottom

### Checkout
- Click the "Checkout" button (currently displays "Coming Soon")
- Future implementation will integrate payment processing

## Contributing

Feel free to submit issues and enhancement requests!

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## About Paradise Nursery

Paradise Nursery is committed to bringing the joy of nature into your home. We carefully select and nurture each plant to ensure it arrives healthy and ready to thrive in your space. Whether you're a seasoned plant parent or just starting your green journey, Paradise Nursery has something special for you.

**Mission:** To make quality houseplants accessible to everyone and inspire a love of indoor gardening.

**Quality Promise:** Every plant is grown with care and inspected before shipping to ensure your complete satisfaction.
