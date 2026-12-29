import React, { useEffect } from "react";
import noProductImage from "../assets/images/noproduct.png";
import { Link } from "react-router-dom";
import Cart from "../componentes/customer/Cart";
import { useNavigate } from "react-router-dom";
import {API_URL} from "../services/api"
import { useCart } from "../context/CartContext";

export const CartItem = () => {
  const { cartItems, setCartItems } = useCart();
  // const [cartItems, setCartItems] = useState(() => {
  //   const savedCart = localStorage.getItem("cartItems");
  //   return savedCart ? JSON.parse(savedCart) : [];
  // });

  const navigate = useNavigate();

  // Save cart changes to localStorage
  useEffect(() => {
    document.title = `Bhala| Cart`;
    if (cartItems.length === 0) {
      navigate("/shop");
    }
  }, [cartItems, navigate]);

  // Update the quantity of one specific product
  const handleQuantityChange = (id, value) => {
    const quantity = Number(value);

    if (!Number.isFinite(quantity) || quantity < 1) return;

    setCartItems((prevItems) =>
      prevItems.map((item) => (item.id === id ? { ...item, quantity } : item)),
    );
  };

  // Remove a product from the cart
  const handleRemove = (id) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };

 

  return (
    <div className="row gap-2">
      <nav className="customer-breadcrumb" aria-label="breadcrumb">
        <ol className="breadcrumb">
          <li className="breadcrumb-item">
            <Link to="/shop">Shop</Link>
          </li>
          <li className="breadcrumb-item">
            <Link to="/cart">Cart</Link>
          </li>
        </ol>
      </nav>
      <div className="col-md-9">
        {cartItems.length === 0 ? (
          <p className="h4">No products in the cart</p>
        ) : (
          cartItems.map((cart) => {
            // Get the active image, or fall back to the first image
            const activeImage =
              cart.images?.find((img) => img.active === true) ||
              cart.images?.[0];

            return (
              <div className="cart-page-item" key={cart.id}>
                <div className="cart-page-item-main">
                  <Link
                    to={`/shop/${cart.slug}`}
                    className="cart-page-item-image"
                  >
                    <img
                      src={
                        activeImage
                          ? `${API_URL}${activeImage.image}`
                          : noProductImage
                      }
                      alt={cart.name}
                    />
                  </Link>
                  <div className="cart-page-item-details">
                    <h2>{cart.name}</h2>
                    <p>{cart.description}</p>
                    <strong>R {Number(cart.price).toFixed(2)}</strong>
                  </div>
                </div>

                <div className="cart-page-item-footer">
                  <span>
                    Subtotal:{" "}
                    <strong>
                      R{" "}
                      {(
                        Number(cart.price) * Number(cart.quantity || 1)
                      ).toFixed(2)}
                    </strong>
                  </span>
                  <div className="cart-page-item-actions">
                    <div
                      className="cart-quantity-control"
                      role="group"
                      aria-label={`Quantity for ${cart.name}`}
                    >
                      <button
                        type="button"
                        aria-label={`Decrease ${cart.name} quantity`}
                        disabled={(Number(cart.quantity) || 1) <= 1}
                        onClick={() =>
                          handleQuantityChange(
                            cart.id,
                            (Number(cart.quantity) || 1) - 1,
                          )
                        }
                      >
                        -
                      </button>
                      <output>{Number(cart.quantity) || 1}</output>
                      <button
                        type="button"
                        aria-label={`Increase ${cart.name} quantity`}
                        onClick={() =>
                          handleQuantityChange(
                            cart.id,
                            (Number(cart.quantity) || 1) + 1,
                          )
                        }
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      className="btn btn-outline-danger cart-remove-button"
                      aria-label={`Remove ${cart.name} from cart`}
                      onClick={() => handleRemove(cart.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
      <Cart cartItems={cartItems} handleRemoveCartItem={handleRemove} />
    </div>
  );
};

export default CartItem;
