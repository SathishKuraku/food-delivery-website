
import { useNavigate } from "react-router-dom";
import { FaStar, FaArrowRight } from "react-icons/fa";
import "./index.css";

const FoodCard = ({ food }) => {
  const navigate = useNavigate();

  return (
    <div className="food-card">

      <div className="food-image">
        <img src={food.image} alt={food.name} />

        <span className="food-rating">
          <FaStar /> {food.rating}
        </span>
      </div>

      <div className="food-content">
        <span className="food-category">
          {food.category}
        </span>

        <h3>{food.name}</h3>

        <p className="food-restaurant">
          {food.restaurant}
        </p>

        <div className="food-card-bottom">
          <h4>₹{food.price}</h4>

          <button
            onClick={() => navigate(`/food/${food.id}`)}
          >
            View Details <FaArrowRight />
          </button>
        </div>
      </div>

    </div>
  );
};

export default FoodCard;
