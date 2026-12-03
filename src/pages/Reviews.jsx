
import ReviewCard from '../components/ReviewCard'
import reviews from '../data/reviews'

function Reviews() {
  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <p className="text-warning fw-bold">CUSTOMER FEEDBACK</p>
        <h1 className="fw-bold">What Our Customers Say</h1>
        <p>
          We appreciate every customer who supports Spilner Bakeshop.
        </p>
      </div>

      <div className="row g-4">
        {reviews.map((review) => (
          <div className="col-md-4" key={review.id}>
            <ReviewCard
              name={review.name}
              review={review.review}
              rating={review.rating}
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export default Reviews
