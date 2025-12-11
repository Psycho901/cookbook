import { useState, useEffect } from 'react';
import RecipeCard from './Recipecard.jsx';
import RecipeModal from './RecipeModal';
import './App.css';

function App() {
  const [recipes, setRecipes] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  const fetchRecipes = async (query = '') => {
    setLoading(true);
    try {
      const url = query
        ? `https://dummyjson.com/recipes/search?q=${encodeURIComponent(query)}&limit=50`
        : 'https://dummyjson.com/recipes?limit=50';
      const res = await fetch(url);
      const data = await res.json();
      setRecipes(data.recipes || []);
    } catch (error) {
      console.error('Error fetching recipes:', error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchRecipes();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchRecipes(searchTerm);
  };

  const handleCardClick = (recipe) => {
    setSelectedRecipe(recipe);
  };

  const closeModal = () => {
    setSelectedRecipe(null);
  };

  return (
    <div className="app">
      <header>
        <h1>🍳 Recipe Finder</h1>
        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search recipes (pizza, biryani, pasta, burger...)"
          />
          <button type="submit">Search</button>
        </form>
      </header>

      <main>
        {loading ? (
          <p className="center">Loading recipes...</p>
        ) : recipes.length ? (
          <div className="recipes-grid">
            {recipes.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                onClick={() => handleCardClick(recipe)}
              />
            ))}
          </div>
        ) : (
          <p className="center">No recipes found. Try another dish name.</p>
        )}
      </main>

      {selectedRecipe && (
        <RecipeModal recipe={selectedRecipe} onClose={closeModal} />
      )}
    </div>
  );
}

export default App;