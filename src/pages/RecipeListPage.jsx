import { useMemo, useState } from 'react'
import RecipeCard from '../components/RecipeCard'
import SearchBar from '../components/SearchBar'
import { recipes } from '../data/recipes'

function RecipeListPage() {
  const [searchTerm, setSearchTerm] = useState('')

  const filteredRecipes = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase()

    if (!normalizedSearch) {
      return recipes
    }

    return recipes.filter((recipe) => {
      const searchableText = [
        recipe.title,
        recipe.category,
        recipe.description,
        recipe.ingredients.join(' ')
      ]
        .join(' ')
        .toLowerCase()

      return searchableText.includes(normalizedSearch)
    })
  }, [searchTerm])

  return (
    <main className="container">
      <header className="hero">
        <p className="hero__eyebrow">Recipe Explorer</p>
        <h1>Find Something Delicious</h1>
        <p>
          Browse easy recipes and use search to quickly find meals by name,
          ingredient, or category.
        </p>
      </header>

      <SearchBar value={searchTerm} onChange={setSearchTerm} />

      {filteredRecipes.length === 0 ? (
        <p className="empty-state">No recipes match your search.</p>
      ) : (
        <section className="recipe-grid" aria-label="Recipe list">
          {filteredRecipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </section>
      )}
    </main>
  )
}

export default RecipeListPage
