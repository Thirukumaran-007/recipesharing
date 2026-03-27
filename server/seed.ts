import type { RecipeRow } from './db'

export const seedRecipes: RecipeRow[] = [
  {
    id: 'r1',
    title: 'Creamy Garlic Pasta',
    author: 'Ayesha',
    image:
      'https://images.unsplash.com/photo-1523986371872-9d3ba2e2f642?auto=format&fit=crop&w=1600&q=80&fm=jpg&ixlib=rb-4.0.3',
    minutes: 25,
    servings: 2,
    difficulty: 'Easy',
    tags: 'Quick,Comfort,Vegetarian',
    description:
      'Silky, garlicky pasta with a light creamy sauce—perfect for a fast, cozy dinner.',
    ingredients: JSON.stringify([
      '200g pasta',
      '4 cloves garlic, sliced',
      '1 tbsp olive oil',
      '1 tbsp butter',
      '150ml milk (or cream)',
      '2 tbsp grated cheese',
      'Salt & black pepper',
      'Chili flakes (optional)',
    ]),
    steps: JSON.stringify([
      'Boil pasta in salted water until al dente. Reserve 1/2 cup pasta water.',
      'Warm olive oil + butter. Sauté garlic until fragrant (do not brown).',
      'Add milk/cream. Simmer 2 minutes; season with salt and pepper.',
      'Toss pasta with sauce, cheese, and a splash of pasta water to loosen.',
      'Finish with chili flakes and extra cheese.',
    ]),
    createdAt: new Date().toISOString(),
  },
  {
    id: 'r2',
    title: 'Mango Yogurt Parfait',
    author: 'Rahul',
    image:
      'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=1600&q=80&fm=jpg&ixlib=rb-4.0.3',
    minutes: 10,
    servings: 1,
    difficulty: 'Easy',
    tags: 'Dessert,No-Cook,Healthy',
    description:
      'Layers of mango, yogurt, and crunchy granola for a bright, fresh snack.',
    ingredients: JSON.stringify([
      '1 ripe mango, diced',
      '200g thick yogurt',
      '2 tbsp granola',
      '1 tsp honey (optional)',
      'Pinch of cardamom (optional)',
    ]),
    steps: JSON.stringify([
      'Mix yogurt with honey/cardamom if using.',
      'Layer mango, yogurt, and granola in a glass.',
      'Top with extra mango and serve immediately.',
    ]),
    createdAt: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
  },
  {
    id: 'r3',
    title: 'Spicy Chickpea Bowl',
    author: 'Sara',
    image:
      'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=1600&q=80&fm=jpg&ixlib=rb-4.0.3',
    minutes: 30,
    servings: 2,
    difficulty: 'Medium',
    tags: 'Protein,Meal Prep,Vegan',
    description:
      'A balanced bowl with spiced chickpeas, fresh salad, and a simple lemon-tahini drizzle.',
    ingredients: JSON.stringify([
      '1 can chickpeas, drained',
      '1 tbsp olive oil',
      '1 tsp paprika',
      '1/2 tsp cumin',
      'Salt & pepper',
      '2 cups cooked rice (or quinoa)',
      'Cucumber + tomato salad',
      '2 tbsp tahini + lemon + water',
    ]),
    steps: JSON.stringify([
      'Toss chickpeas with oil and spices. Pan-toast until golden.',
      'Prepare salad and cook rice/quinoa.',
      'Whisk tahini with lemon and water to a drizzle consistency.',
      'Assemble bowls: grains, chickpeas, salad, drizzle.',
    ]),
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
  },
]
