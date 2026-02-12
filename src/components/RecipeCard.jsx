import { Link } from 'react-router-dom'

function RecipeCard({ recipe }) {
  return (
    <article className="recipe-card">
      <img src={recipe.image} alt={recipe.title} className="recipe-card__image" />
      <div className="recipe-card__body">
        <p className="recipe-card__category">{recipe.category}</p>
        <h2>{recipe.title}</h2>
        <p className="recipe-card__description">{recipe.description}</p>
        <div className="recipe-card__meta">
          <span>{recipe.cookTime}</span>
          <span>{recipe.servings} servings</span>
        </div>
        <Link to={`/recipe/${recipe.id}`} className="recipe-card__link">
          View recipe
        </Link>
      </div>
    </article>
  )
}

export default RecipeCard
