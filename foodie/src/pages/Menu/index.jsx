
import { useEffect, useState } from "react";
import API from "../../services/api";
import FoodCard from "../../components/FoodCard";
import "./index.css";

const Menu = () => {
  const [foods, setFoods] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);

  const foodsPerPage = 6;

  const categories = [
    "All",
    "Burger",
    "Pizza",
    "Biryani",
    "Snacks",
    "Desserts",
    "Sandwich"
  ];

  useEffect(() => {
    const getFoods = async () => {
      try {
        const response = await API.get("/foods");
        setFoods(response.data);
      } catch (error) {
        console.log("Error loading foods:", error);
      } finally {
        setLoading(false);
      }
    };

    getFoods();
  }, []);

  // Search and category filtering
  const filteredFoods = foods.filter((food) => {
    const matchesSearch =
      food.name.toLowerCase().includes(search.toLowerCase()) ||
      food.restaurant.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || food.category === category;

    return matchesSearch && matchesCategory;
  });

  // Pagination
  const totalPages = Math.ceil(filteredFoods.length / foodsPerPage);

  const lastIndex = currentPage * foodsPerPage;
  const firstIndex = lastIndex - foodsPerPage;

  const currentFoods = filteredFoods.slice(firstIndex, lastIndex);

  const changeCategory = (value) => {
    setCategory(value);
    setCurrentPage(1);
  };

  const changeSearch = (value) => {
    setSearch(value);
    setCurrentPage(1);
  };

  return (
    <div className="menu-page">

      <div className="menu-heading">
        <h1>Explore Our Menu</h1>
        <p>Find your favourite food and order online.</p>
      </div>

      {/* Search */}
      <div className="menu-search">
        <input
          type="text"
          placeholder="Search food or restaurant..."
          value={search}
          onChange={(e) => changeSearch(e.target.value)}
        />
      </div>

      {/* Categories */}
      <div className="menu-categories">
        {categories.map((item) => (
          <button
            key={item}
            className={category === item ? "active" : ""}
            onClick={() => changeCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      {/* Food List */}
      {loading ? (
        <p className="menu-message">Loading food items...</p>
      ) : filteredFoods.length === 0 ? (
        <p className="menu-message">No food items found.</p>
      ) : (
        <>
          <div className="menu-info">
            <p>
              Showing {firstIndex + 1} -{" "}
              {Math.min(lastIndex, filteredFoods.length)} of{" "}
              {filteredFoods.length} items
            </p>
          </div>

          <div className="food-grid">
            {currentFoods.map((food) => (
              <FoodCard key={food.id} food={food} />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="pagination">

              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(currentPage - 1)}
              >
                Previous
              </button>

              {Array.from(
                { length: totalPages },
                (_, index) => index + 1
              ).map((page) => (
                <button
                  key={page}
                  className={currentPage === page ? "active" : ""}
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </button>
              ))}

              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(currentPage + 1)}
              >
                Next
              </button>

            </div>
          )}
        </>
      )}

    </div>
  );
};

export default Menu;
