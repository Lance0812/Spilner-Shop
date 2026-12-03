
import ProductCard from '../components/ProductCard'
import products from '../data/products'

function Menu() {
  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <p className="text-warning fw-bold">FRESH FROM OUR OVEN</p>
        <h1 className="fw-bold">Our Menu</h1>
        <p>Explore the delicious treats of Spilner Bakeshop.</p>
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
    </div>
  )
}

export default Menu
