const RecipeModal = ({ recipe, onClose }) => {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>✖</button>
        <img src={recipe.image} alt={recipe.name} className="modal-img" />
        <h2>{recipe.name}</h2>
        <p className="cuisine">🍴 {recipe.cuisine}</p>

        <div className="details">
          <span>⏱️ Prep: {recipe.prepTimeMinutes} min</span>
          <span>🔥 Cook: {recipe.cookTimeMinutes} min</span>
          <span>👥 {recipe.servings} servings</span>
          <span>⭐ {recipe.rating}</span>
        </div>

        <h3>Ingredients</h3>
        <ul className="modal-list">
          {recipe.ingredients?.map((ing, i) => (
            <li key={i}>{ing}</li>
          ))}
        </ul>

        <h3>Instructions</h3>
        <ol className="modal-list">
          {recipe.instructions?.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>
      </div>
    </div>
  );
};

export default RecipeModal;