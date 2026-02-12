import { Link, useParams } from 'react-router-dom'
import RecipeDetail from '../components/RecipeDetail'
import { recipes } from '../data/recipes'

function RecipeDetailPage() {
  const { id } = useParams()
  const recipe = recipes.find((item) => item.id === id)

  if (!recipe) {
    return (
      <main className="container">
        <p className="empty-state">Recipe not found.</p>
        <Link to="/" className="back-link">
          Back to recipes
        </Link>
      </main>
    )
  }

  return (
    <main className="container">
      <Link to="/" className="back-link">
        Back to recipes
      </Link>
      <RecipeDetail recipe={recipe} />
    </main>
  )
}

export default RecipeDetailPage
