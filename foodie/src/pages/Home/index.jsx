
import { Link } from "react-router-dom";
import "./index.css";

const foodItems = [
  {
    name: "Delicious Burger",
    category: "Burger",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600"
  },
  {
    name: "Italian Pizza",
    category: "Pizza",
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600"
  },
  {
    name: "Chicken Biryani",
    category: "Biryani",
    image:
      "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=600"
  },
  {
    name: "Sweet Dessert",
    category: "Dessert",
    image:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600"
  }
];

const Home = () => {
  return (
    <div className="home-page">
      <section className="home-hero">

        <div className="home-content">
          <span className="home-tag">🍴 Welcome to Foodie</span>

          <h1>
            Good Food,
            <span> Good Mood!</span>
          </h1>

          <p>
            Discover delicious meals from your favourite restaurants.
            Fresh food, amazing taste, and quick delivery at your doorstep.
          </p>

          <div className="home-buttons">
            <Link to="/menu" className="home-btn">
              Explore Menu →
            </Link>

            <Link to="/menu" className="order-btn">
              Order Now 🛒
            </Link>
          </div>

          <div className="home-stats">
            <div>
              <h3>Fresh</h3>
              <span>Quality Food</span>
            </div>
            <div>
              <h3>Fast</h3>
              <span>Home Delivery</span>
            </div>
            <div>
              <h3>Best</h3>
              <span>Food Experience</span>
            </div>
          </div>
        </div>

        <div className="home-food-grid">
          {foodItems.map((food) => (
            <div className="home-food-card" key={food.name}>
              <img
                src={food.image}
                alt={food.name}
                onError={(e) => {
                  e.currentTarget.style.visibility = "hidden";
                }}
              />
              <div className="food-card-label">
                <h3>{food.name}</h3>
                <span>{food.category}</span>
              </div>
            </div>
          ))}
        </div>

      </section>
    </div>
  );
};

export default Home;
