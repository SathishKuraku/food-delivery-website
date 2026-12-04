
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import API from "../../services/api";
import "./index.css";

const Checkout = () => {
  const navigate = useNavigate();

  const { cart, totalPrice, clearCart } = useCart();
  const { user } = useAuth();

  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  const deliveryFee = 30;
  const finalTotal = totalPrice + deliveryFee;

  const handleOrder = async (e) => {
    e.preventDefault();

    if (!user) {
      alert("Please login before placing an order.");
      navigate("/login");
      return;
    }

    if (cart.length === 0) {
      alert("Your cart is empty.");
      navigate("/cart");
      return;
    }

    setLoading(true);

    const orderData = {
      userId: user.id,
      customerName: user.name,
      email: user.email,
      phone: phone,
      address: address,
      items: cart,
      total: finalTotal,
      status: "Order Placed",
      date: new Date().toLocaleString()
    };

    try {
      await API.post("/orders", orderData);

      clearCart();

      alert("Your order has been placed successfully!");
      navigate("/orders");
    } catch (error) {
      console.log("Order error:", error);
      alert("Unable to place order. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="checkout-empty">
        <h2>Your cart is empty!</h2>
        <Link to="/">Explore Food</Link>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <h1>Checkout</h1>

      <div className="checkout-container">
        <form className="checkout-form" onSubmit={handleOrder}>
          <h2>Delivery Details</h2>

          <label>Full Name</label>
          <input
            type="text"
            value={user?.name || ""}
            readOnly
          />

          <label>Email</label>
          <input
            type="email"
            value={user?.email || ""}
            readOnly
          />

          <label>Phone Number</label>
          <input
            type="tel"
            placeholder="Enter phone number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            pattern="[0-9]{10}"
            title="Enter a valid 10-digit phone number"
            required
          />

          <label>Delivery Address</label>
          <textarea
            placeholder="Enter your complete delivery address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "Placing Order..." : "Place Order"}
          </button>
        </form>

        <div className="checkout-summary">
          <h2>Order Summary</h2>

          {cart.map((item) => (
            <div className="checkout-item" key={item.id}>
              <span>{item.name} x {item.quantity}</span>
              <span>₹{item.price * item.quantity}</span>
            </div>
          ))}

          <div className="checkout-item">
            <span>Subtotal</span>
            <span>₹{totalPrice}</span>
          </div>

          <div className="checkout-item">
            <span>Delivery Fee</span>
            <span>₹{deliveryFee}</span>
          </div>

          <div className="checkout-total">
            <span>Total</span>
            <span>₹{finalTotal}</span>
          </div>

          <p className="payment-note">
            Payment method: Cash on Delivery
          </p>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
