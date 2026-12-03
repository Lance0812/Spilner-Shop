
import Hero from '../components/Hero'
import ProductCard from '../components/ProductCard'
import products from '../data/products'

function Home() {
  return (
    <>
      <Hero />

      <section className="container py-5">
        <div className="text-center mb-5">
          <h2 className="fw-bold">Our Best Sellers</h2>
          <p className="text-muted">
            Enjoy some of our freshly baked favorites.
          </p>
        </div>

        <div className="row g-4">
          {products.map((product) => (
            <div className="col-md-6" key={product.id}>
              <ProductCard
                image={product.image}
                name={product.name}
                description={product.description}
              />
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

export default Home
