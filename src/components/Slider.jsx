import { useState, useEffect } from 'react'
import './Slider.css'

const slides = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1200&h=500&fit=crop',
    title: 'Summer Sale - 50% Off',
    description: 'Sab se best deals ab available hain. Aaj hi shop karein!',
    cta: 'Shop Now',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&h=500&fit=crop',
    title: 'New Arrivals',
    description: 'Latest fashion aur electronics collection dekhein.',
    cta: 'Explore',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1472851298517-52c7d77c3bb4?w=1200&h=500&fit=crop',
    title: 'Free Delivery',
    description: 'Rs. 2000 se zyada order par free shipping.',
    cta: 'Order Now',
  },
]

function Slider() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const goTo = (index) => setCurrent(index)
  const prev = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length)
  const next = () => setCurrent((prev) => (prev + 1) % slides.length)

  return (
    <section className="slider" id="slider">
      <div className="slider-track" style={{ transform: `translateX(-${current * 100}%)` }}>
        {slides.map((slide) => (
          <div key={slide.id} className="slide">
            <img src={slide.image} alt={slide.title} className="slide-image" />
            <div className="slide-overlay">
              <div className="slide-content">
                <h2>{slide.title}</h2>
                <p>{slide.description}</p>
                <a href="#products" className="btn btn-primary">{slide.cta}</a>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className="slider-btn slider-btn-prev" onClick={prev} aria-label="Previous">
        &#8249;
      </button>
      <button className="slider-btn slider-btn-next" onClick={next} aria-label="Next">
        &#8250;
      </button>

      <div className="slider-dots">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`dot ${index === current ? 'active' : ''}`}
            onClick={() => goTo(index)}
            aria-label={`Slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  )
}

export default Slider
