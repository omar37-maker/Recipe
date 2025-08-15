import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const Home = () => {
  const [categories, setCategories] = useState([]);
  const [meals, setMeals] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    axios
      .get("https://www.themealdb.com/api/json/v1/1/list.php?c=list")
      .then((res) =>
        setCategories(["All", ...res.data.meals.map((c) => c.strCategory)])
      );
    fetchMeals();
  }, []);

  const fetchMeals = (category) => {
    if (!category || category === "All") {
      axios
        .get("https://www.themealdb.com/api/json/v1/1/search.php?s=")
        .then((res) => setMeals(res.data.meals || []));
    } else {
      axios
        .get(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`)
        .then((res) => setMeals(res.data.meals || []));
    }
  };
  return (
    <div className="p-6">
      <h1 className="text-center text-3xl font-bold mb-6">
        Learn, Cook, Eat Your Food
      </h1>

      <div className="flex flex-wrap justify-center gap-3 mb-8">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`px-4 py-2 rounded-full border cursor-pointer ${
              activeCategory === cat
                ? "bg-black text-white"
                : "bg-white text-black"
            }`}
            onClick={() => {
              setActiveCategory(cat);
              fetchMeals(cat);
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {meals.map((meal) => (
          <div
            key={meal.idMeal}
            className="bg-white rounded-xl shadow p-4 text-center"
          >
            <img
              src={meal.strMealThumb}
              alt={meal.strMeal}
              className="w-32 h-32 rounded-full mx-auto object-cover transition-transform duration-700 hover:rotate-360"
            />
            <h3 className="mt-3 font-bold">{meal.strMeal}</h3>
            <Link
              to={`/meal/${meal.idMeal}`}
              className="mt-3 inline-block bg-green-500 text-white px-4 py-2 rounded-lg cursor-pointer hover:bg-green-600"
            >
              View Recipe
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
