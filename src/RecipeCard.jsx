import React from "react";

function RecipeCard({
  name,
  cookingTime,
  difficulty,
  description,
  image,
  ingredients = [],
  dietaryTags = []
}) {
  const defaultImage = "https://via.placeholder.com/600x400?text=No+Image";
  
  const difficultyClass = (() => {
    if (!difficulty) return "";
    const d = difficulty.toLowerCase();
    if (d === "easy") return "difficulty-easy";
    if (d === "medium") return "difficulty-medium";
    if (d === "hard") return "difficulty-hard";
    return "";
  })();

  return (
    <article className="recipe-card" aria-label={name}>
      <div className="image-wrap">
        <img src={image || defaultImage} alt={name} className="recipe-image" />
      </div>

      <div className="card-body">
        <header className="card-header">
          <h3 className="recipe-name">{name}</h3>
          <span className="recipe-time">⏱ {cookingTime} mins</span>
        </header>

        <p className={`recipe-difficulty ${difficultyClass}`}>{difficulty}</p>
        <p className="recipe-description">{description}</p>

        {dietaryTags && dietaryTags.length > 0 && (
          <div className="tags">
            {dietaryTags.map((t, i) => (
              <span key={i} className="tag">{t}</span>
            ))}
          </div>
        )}

        {ingredients && ingredients.length > 0 && (
          <p className="ingredients">
            <strong>Ingredients:</strong> {ingredients.join(", ")}
          </p>
        )}
      </div>
    </article>
  );
}

export default RecipeCard;
