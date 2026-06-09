import Header from './components/Header'
import Nav from './components/Nav'
import Slider from './components/Slider'
import Products from './components/Products'
import Footer from './components/Footer'
import './App.css'

function App() {
  return (
    <div className="app">
      <Header />
      <Nav />
      <main>
        <Slider />
        <Products />
      </main>
      <Footer />
    </div>
  )
}

export default App
