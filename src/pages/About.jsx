
function About() {
  return (
    <div className="container py-5">
      <div className="row align-items-center g-4 mb-5">
        <div className="col-lg-8">
          <p className="text-warning fw-bold">OUR STORY</p>
          <h1 className="fw-bold">About Spilner Bakeshop</h1>

          <p className="lead">
            Welcome to Spilner Bakeshop, where every baked treat
            is made to bring happiness to your day.
          </p>

          <p>
            We offer delicious breads and pastries prepared with
            care. Our goal is to provide our customers with
            enjoyable and freshly baked products for every occasion.
          </p>

          <p>
            Whether you are looking for a quick snack or something
            sweet to share with family and friends, Spilner Bakeshop
            is happy to serve you.
          </p>
        </div>
      </div>

      <section className="py-4">
        <div className="text-center mb-4">
          <h2 className="fw-bold">Meet Our Team</h2>
          <p>The people who help make every visit special.</p>
        </div>

        <div className="row g-4">
          <div className="col-md-4">
            <div className="card h-100 shadow-sm text-center p-3">
              <div className="card-body">
                <h5 className="fw-bold">Our Bakers</h5>
                <p>
                  Prepare fresh and delicious breads and pastries
                  with care.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card h-100 shadow-sm text-center p-3">
              <div className="card-body">
                <h5 className="fw-bold">Customer Service</h5>
                <p>
                  Welcome customers and help provide a pleasant
                  bakery experience.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card h-100 shadow-sm text-center p-3">
              <div className="card-body">
                <h5 className="fw-bold">Quality Team</h5>
                <p>
                  Help maintain the freshness and quality of
                  our bakery products.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
