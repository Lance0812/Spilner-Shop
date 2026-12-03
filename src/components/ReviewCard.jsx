
function ReviewCard({ name, review, rating }) {
  return (
    <div className="card h-100 shadow-sm">
      <div className="card-body p-4">
        <h5 className="text-warning">{'★'.repeat(rating)}</h5>

        <p>{review}</p>

        <h6 className="fw-bold mb-0">{name}</h6>
        <small className="text-muted">Customer</small>
      </div>
    </div>
  )
}

export default ReviewCard
