import './Nav.css'

const navLinks = [
  { label: 'Home', href: '#' },
  { label: 'Products', href: '#products' },
  { label: 'Deals', href: '#slider' },
  { label: 'About', href: '#footer' },
  { label: 'Contact', href: '#footer' },
]

function Nav() {
  return (
    <nav className="nav">
      <div className="container">
        <ul className="nav-list">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a href={link.href} className="nav-link">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}

export default Nav
