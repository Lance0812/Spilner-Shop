
function ProductCard({ image, name, description }) {
  return (
    <div className="card h-100 shadow-sm">
      <img
        src={image}
        className="card-img-top"
        alt={name}
      />

      <div className="card-body text-center">
        <h5 className="card-title fw-bold">{name}</h5>
        <p className="card-text">{description}</p>
      </div>
    </div>
  )
}

export default ProductCard
