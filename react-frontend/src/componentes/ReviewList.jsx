import { useAuth } from "../context/AuthContext";
import RatingStars from "./customer/RatingStars";
import {API_URL} from "../services/api";

function ReviewList({ reviews, handleUpdateReview, handleDeleteReview }) {
  const { user } = useAuth();

  return (
    <div className="review-list">
      {reviews.length === 0 ? (
        <div className="review-empty">No reviews yet. Be the first to share one.</div>
      ) : (
        <ul className="list-group review-items">
          {reviews.map((review) => (
            <li className="list-group-item review-card" key={review.id}>
              <div className="review-card-header">
                <div className="review-author">
                  <img
                    className="review-avatar"
                    src={`${API_URL}/images${review?.user?.profile?.image || "/images/profile/profile.png"}`}
                    alt=""
                    width={40}
                    height={40}
                  />
                  <strong className="review-author-name">
                    {review.user.name}
                  </strong>
                </div>
                {user?.id == review?.user.id && (
                  <div className="dropdown review-actions">
                    <button
                      className="btn btn-light btn-sm text-secondary"
                      type="button"
                      data-bs-toggle="dropdown"
                      aria-expanded="false"
                      aria-label="Review actions"
                    >
                      &#8942;
                    </button>
                    <ul className="dropdown-menu dropdown-menu-end shadow-sm">
                      <li>
                        <button
                          className="dropdown-item d-flex align-items-center"
                          type="button"
                          onClick={() => handleUpdateReview(review)}
                        >
                          <span className="me-2 text-primary">&#9998;</span>
                          Edit
                        </button>
                      </li>
                      <li>
                        <button
                          className="dropdown-item d-flex align-items-center text-danger"
                          type="button"
                          onClick={() => handleDeleteReview(review.id)}
                        >
                          <span className="me-2">&#128465;</span> Delete
                        </button>
                      </li>
                    </ul>
                  </div>
                )}
              </div>
              <div className="review-card-content">
                <RatingStars rating={review.ratings} />
                <p className="review-text">{review.review}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ReviewList;
