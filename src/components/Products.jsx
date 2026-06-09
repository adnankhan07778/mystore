import './Products.css'

const products = [
  {
    id: 1,
    name: 'Wireless Headphones',
    price: 'Rs. 4,999',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
    badge: 'Best Seller',
  },
  {
    id: 2,
    name: 'Smart Watch Pro',
    price: 'Rs. 12,499',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
    badge: 'New',
  },
  {
    id: 3,
    name: 'Running Shoes',
    price: 'Rs. 6,299',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop',
    badge: 'Sale',
  },
  {
    id: 4,
    name: 'Leather Backpack',
    price: 'Rs. 3,799',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop',
    badge: null,
  },
  {
    id: 5,
    name: 'Coffee Maker',
    price: 'Rs. 8,999',
    image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400&h=400&fit=crop',
    badge: 'Hot',
  },
  {
    id: 6,
    name: 'Sunglasses Classic',
    price: 'Rs. 2,499',
    image: 'https://images.unsplash.com/photo-1572635196233-14f0f41a4d0d?w=400&h=400&fit=crop',
    badge: null,
  },
]

function Products() {
  return (
    <section className="products" id="products">
      <div className="container">
        <h2 className="section-title">Featured Products</h2>
        <p className="section-subtitle">
          Hamare sab se popular products — quality aur style dono ek saath
        </p>

        <div className="products-grid">
          {products.map((product) => (
            <article key={product.id} className="product-card">
              <div className="product-image-wrap">
                <img src={product.image} alt={product.name} className="product-image" />
                {product.badge && (
                  <span className="product-badge">{product.badge}</span>
                )}
              </div>
              <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <p className="product-price">{product.price}</p>
                <button className="btn btn-primary product-btn">Add to Cart</button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Products
