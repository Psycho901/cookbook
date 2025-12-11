const RecipeCard = ({ recipe, onClick }) => {
  // instructions is an array of steps from the API
  const firstStep = recipe.instructions && recipe.instructions.length
    ? recipe.instructions[0]
    : 'Click to view full recipe.';

  return (
    <div className="recipe-card" onClick={onClick}>
      <img src={recipe.image} alt={recipe.name} loading="lazy" />
      <div className="recipe-info">
        <h3>{recipe.name}</h3>
        <p className="cuisine">🍴 {recipe.cuisine}</p>
        <div className="details">
          <span>⏱️ {recipe.prepTimeMinutes} min</span>
          <span>👥 {recipe.servings} servings</span>
          <span>⭐ {recipe.rating}</span>
        </div>
        <p className="short-text">
          {firstStep.length > 80 ? firstStep.slice(0, 80) + '...' : firstStep}
        </p>
      </div>
    </div>
  );
};

export default RecipeCard;