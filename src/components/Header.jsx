import './Header.css'

function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <div className="logo">
          <img
            src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=50&h=50&fit=crop"
            alt="ShopZone Logo"
            className="logo-img"
          />
          <span className="logo-text">ShopZone</span>
        </div>

        <div className="header-search">
          <input type="text" placeholder="Products search karein..." />
          <button className="btn btn-primary">Search</button>
        </div>

        <div className="header-actions">
          <a href="#products" className="header-link">
            <span>🛒</span> Cart
          </a>
          <a href="#footer" className="header-link">
            <span>👤</span> Account
          </a>
        </div>
      </div>
    </header>
  )
}

export default Header
