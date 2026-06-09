import './Footer.css'

function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">
              <img
                src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=50&h=50&fit=crop"
                alt="ShopZone"
              />
              <span>ShopZone</span>
            </div>
            <p className="footer-desc">
              Pakistan ka trusted online store. Quality products, fast delivery,
              aur best prices — sab kuch ek jagah.
            </p>
            <img
              src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=300&h=120&fit=crop"
              alt="Happy customers"
              className="footer-banner"
            />
          </div>

          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#">Home</a></li>
              <li><a href="#products">Products</a></li>
              <li><a href="#slider">Deals</a></li>
              <li><a href="#">Privacy Policy</a></li>
            </ul>
          </div>

          <div className="footer-links">
            <h4>Customer Service</h4>
            <ul>
              <li><a href="#">Help Center</a></li>
              <li><a href="#">Track Order</a></li>
              <li><a href="#">Returns</a></li>
              <li><a href="#">Contact Us</a></li>
            </ul>
          </div>

          <div className="footer-contact">
            <h4>Contact</h4>
            <ul>
              <li>📍 Karachi, Pakistan</li>
              <li>📞 +92 300 1234567</li>
              <li>✉️ info@shopzone.pk</li>
            </ul>
            <div className="footer-social">
              <a href="#" aria-label="Facebook">f</a>
              <a href="#" aria-label="Instagram">in</a>
              <a href="#" aria-label="Twitter">t</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 ShopZone. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
