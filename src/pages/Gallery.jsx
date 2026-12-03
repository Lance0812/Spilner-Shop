
import bakery from '../assets/bakery.jpg'
import cheesebread from '../assets/cheesebread.jpg'
import pastries from '../assets/pastries.jpg'

function Gallery() {
  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <p className="text-warning fw-bold">OUR BAKERY</p>
        <h1 className="fw-bold">Our Gallery</h1>
        <p>Take a look at the delicious products of Spilner Bakeshop.</p>
      </div>

      <div className="row g-4">
        <div className="col-md-6">
          <img
            src={bakery}
            alt="Spilner Bakeshop"
            className="img-fluid rounded shadow w-100"
          />
        </div>

        <div className="col-md-6">
          <img
            src={cheesebread}
            alt="Fresh cheese bread"
            className="img-fluid rounded shadow w-100"
          />
        </div>

        <div className="col-md-6">
          <img
            src={pastries}
            alt="Fresh pastries"
            className="img-fluid rounded shadow w-100"
          />
        </div>
      </div>
    </div>
  )
}

export default Gallery
