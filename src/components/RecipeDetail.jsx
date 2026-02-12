function RecipeDetail({ recipe }) {
  return (
    <article className="recipe-detail">
      <img src={recipe.image} alt={recipe.title} className="recipe-detail__image" />
      <div className="recipe-detail__content">
        <p className="recipe-detail__category">{recipe.category}</p>
        <h1>{recipe.title}</h1>
        <p>{recipe.description}</p>
        <div className="recipe-detail__meta">
          <span>{recipe.cookTime}</span>
          <span>{recipe.servings} servings</span>
        </div>

        <section>
          <h2>Ingredients</h2>
          <ul>
            {recipe.ingredients.map((ingredient) => (
              <li key={ingredient}>{ingredient}</li>
            ))}
          </ul>
        </section>

        <section>
          <h2>Instructions</h2>
          <ol>
            {recipe.instructions.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>
      </div>
    </article>
  )
}

export default RecipeDetail
