
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FaStar, FaArrowLeft } from "react-icons/fa";
import API from "../../services/api"
import { useCart } from "../../context/CartContext"
import "./index.css";

const FoodDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [food, setFood] = useState(null);
  const [loading, setLoading] = useState(true);

  const { addToCart } = useCart();

  useEffect(() => {
    getFoodDetails();
  }, [id]);

  const getFoodDetails = async () => {
    try {
      const response = await API.get(`/foods/${id}`);
      setFood(response.data);
    } catch (error) {
      console.log("Error fetching food details:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    addToCart(food);
    navigate("/cart");
  };

  if (loading) {
    return <h2 className="loading">Loading food details...</h2>;
  }

  if (!food) {
    return <h2 className="loading">Food item not found.</h2>;
  }

  return (
    <div className="details-page">
      <button className="back-btn" onClick={() => navigate("/")}>
        <FaArrowLeft /> Back to Menu
      </button>

      <div className="details-container">
        <div className="details-image">
          <img src={food.image} alt={food.name} />
        </div>

        <div className="details-info">
          <span className="food-category">{food.category}</span>

          <h1>{food.name}</h1>

          <p className="restaurant-name">{food.restaurant}</p>

          <div className="details-rating">
            <FaStar /> {food.rating}
          </div>

          <h2 className="details-price">₹{food.price}</h2>

          <p className="details-description">
            {food.description}
          </p>

          <button
            className="add-cart-btn"
            onClick={handleAddToCart}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default FoodDetails;
