
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import API from "../../services/api";
import "./index.css";

const Orders = () => {
  const { user } = useAuth();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      getOrders();
    } else {
      setLoading(false);
    }
  }, [user]);

  const getOrders = async () => {
    try {
      const response = await API.get("/orders");

      const userOrders = response.data.filter(
        (order) => String(order.userId) === String(user.id)
      );

      setOrders(userOrders.reverse());
    } catch (error) {
      console.log("Error fetching orders:", error);
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="orders-empty">
        <h2>Please login to view your orders.</h2>
        <Link to="/login">Login</Link>
      </div>
    );
  }

  if (loading) {
    return <h2 className="orders-loading">Loading orders...</h2>;
  }

  return (
    <div className="orders-page">
      <h1>My Orders</h1>

      {orders.length === 0 ? (
        <div className="orders-empty">
          <h2>No orders yet!</h2>
          <p>Your food orders will appear here.</p>
          <Link to="/">Order Food</Link>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div className="order-card" key={order.id}>
              <div className="order-header">
                <h3>Order #{order.id}</h3>
                <span className={`order-status ${order.status.toLowerCase().replaceAll(" ", "-")}`}>
                  {order.status}
                </span>
              </div>

              <p>Customer: {order.customerName}</p>
              <p>Order Date: {order.date}</p>
              <p>Delivery Address: {order.address}</p>
              <p>Phone: {order.phone}</p>

              <h4>Ordered Items</h4>

              {order.items.map((item) => (
                <div className="ordered-item" key={item.id}>
                  <span>{item.name} x {item.quantity}</span>
                  <span>₹{item.price * item.quantity}</span>
                </div>
              ))}

              <div className="order-total">
                Total Amount: ₹{order.total}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
