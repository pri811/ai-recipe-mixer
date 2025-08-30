import React, { useState } from "react";
import "./App.css";

function App() {
  const [ingredients, setIngredients] = useState("");
  const [recipe, setRecipe] = useState(null);

  const handleMixRecipe = async () => {
    try {
      const response = await fetch("http://localhost:5000/mix", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ingredients }),
      });
      const data = await response.json();
      setRecipe(data);
    } catch (err) {
      console.error("Error fetching recipe:", err);
    }
  };

  return (
    <div className="app">
      <h1 className="title">🍴 AI Recipe Mixer 2.0</h1>

      <textarea
        className="input-box"
        rows="3"
        placeholder="Enter ingredients (e.g., egg, cheese, tomato)..."
        value={ingredients}
        onChange={(e) => setIngredients(e.target.value)}
      ></textarea>

      <button className="mix-btn" onClick={handleMixRecipe}>
        ✨ Mix Recipe
      </button>

      {recipe && (
        <div className="recipe-card">
          <h2>Ingredients:</h2>
          <p>{recipe.ingredients}</p>

          <h2>How to Make:</h2>
          <ol>
            {recipe.steps.map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}

export default App;
