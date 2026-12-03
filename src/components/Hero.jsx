
import { Link } from 'react-router-dom'
import bakery from '../assets/bakery.jpg'

function Hero() {
  return (
    <section className="container py-5">
      <div className="row align-items-center g-4">
        <div className="col-lg-6">
          <p className="text-warning fw-bold">Welcome to Spilner Bakeshop</p>
          <h1 className="display-4 fw-bold">
            Freshly Baked, Made with Love.
          </h1>
          <p className="lead">
            Discover delicious breads and pastries made
            to bring sweetness to your everyday moments.
          </p>

          <Link to="/menu" className="btn btn-warning btn-lg">
            Explore Our Menu
          </Link>
        </div>

        <div className="col-lg-6">
          <img
            src={bakery}
            alt="Spilner Bakeshop"
            className="img-fluid rounded shadow"
          />
        </div>
      </div>
    </section>
  )
}

export default Hero
