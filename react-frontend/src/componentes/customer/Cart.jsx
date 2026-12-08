import { Link, useLocation } from "react-router-dom";
import noProductImage from "../../assets/images/noproduct.png";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";
import { API_URL } from "../../services/api";
function Cart({ cartItems = [], handleRemoveCartItem, className = "col" }) {
  const { pathname } = useLocation();
  const { user } = useAuth();
  const { setCartItems } = useCart();
  const itemCount = cartItems.reduce(
    (total, item) => total + (Number(item.quantity) || 1),
    0,
  );
  const cartTotal = cartItems.reduce(
    (total, item) =>
      total + Number(item.price) * (Number(item.quantity) || 1),
    0,
  );

  const changeQuantity = (id, change) => {
    setCartItems((items) =>
      items.map((item) => {
        if (item.id !== id) return item;

        const quantity = Math.max(1, Number(item.quantity) || 1);
        return { ...item, quantity: Math.max(1, quantity + change) };
      }),
    );
  };

  return (
    <div className={className}>
      <div className="row cart border shadow p-2 mb-4 rounded">
        <p className="fw-semibold">Shop smart and quick.</p>
        <p className="fw-semibold">Get it here, be the first.</p>
        <p>
          {!user && (
            <Link to="/login" className="btn-link text-info mt-2">
              SIGN IN
            </Link>
          )}
        </p>
      </div>
      {cartItems.length === 0 ? (
        <div className="row cart cart-header border shadow rounded p-2 ">
          <h5>Cart is empty</h5>
        </div>
      ) : (
        <div className="row border shadow cart justify-content-center rounded">
          <p className="mt-2">
            You have{" "}
            <span className="badge rounded-pill text-bg-dark">
              {itemCount}
            </span>{" "}
            items in a cart
          </p>
          {cartItems.map((item) => {
            const activeImage = item.images?.find((img) => img.active);

            return (
              <div className="cart-body" key={item.id}>
                <div className="cart-img-wrapper">
                  <Link to={`/shop/${item.slug}`}>
                    {activeImage ? (
                      <img
                        src={`${API_URL}${activeImage.thumbnail}`}
                        className="cart-img"
                        alt={item.name}
                      />
                    ) : (
                      <img
                        src={noProductImage}
                        className="cart-img"
                        alt="No product"
                      />
                    )}
                  </Link>
                </div>

                <div className="cart-content">
                  <button
                    type="button"
                    className="btn btn-danger btn-sm remove-btn"
                    onClick={() => handleRemoveCartItem(item.id)}
                    aria-label={`Remove ${item.name} from cart`}
                  >
                    &times;
                  </button>
                  <h3 className="cart-item-name">{item.name}</h3>
                  <p className="cart-item-price">
                    R {Number(item.price).toFixed(2)} each
                  </p>
                  <div className="cart-item-meta">
                    <div
                      className="cart-quantity-control"
                      role="group"
                      aria-label={`Quantity for ${item.name}`}
                    >
                      <button
                        type="button"
                        aria-label={`Decrease ${item.name} quantity`}
                        disabled={(Number(item.quantity) || 1) <= 1}
                        onClick={() => changeQuantity(item.id, -1)}
                      >
                        -
                      </button>
                      <output>{Number(item.quantity) || 1}</output>
                      <button
                        type="button"
                        aria-label={`Increase ${item.name} quantity`}
                        onClick={() => changeQuantity(item.id, 1)}
                      >
                        +
                      </button>
                    </div>
                    <strong className="cart-item-subtotal">
                      R{" "}
                      {(
                        Number(item.price) * (Number(item.quantity) || 1)
                      ).toFixed(2)}
                    </strong>
                  </div>
                </div>
              </div>
            );
          })}

          <div className="cart-summary">
            <h4>Cart Summary</h4>
            <div className="cart-summary-row">
              <span>Items</span>
              <strong>{itemCount}</strong>
            </div>
            <div className="cart-summary-row">
              <strong>Total</strong>
              <strong>R {cartTotal.toFixed(2)}</strong>
            </div>
          </div>
          <div className="cart-actions">
            <Link
              to="/cart"
              className="btn btn-info"
              disabled={cartItems.length === 0}
            >
              Go to Cart
            </Link>
            {user &&  pathname === "/cart" && (
              <Link to="/shipping" className="btn btn-primary mt-2 mb-2">
                Continue
              </Link>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;
