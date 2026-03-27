import type { Recipe } from '../types'

export const recipes: Recipe[] = [
  {
    id: 'r1',
    title: 'Creamy Garlic Pasta',
    author: 'Ayesha',
    image:
      'https://images.unsplash.com/photo-1523986371872-9d3ba2e2f642?auto=format&fit=crop&w=1600&q=80&fm=jpg&ixid=MnwyMDkyMnwwfDF8c2VhcmNofDF8fHBhc3RhfGVufDB8fHx8MTcwMDAwMDAwMA&ixlib=rb-4.0.3',
    minutes: 25,
    servings: 2,
    difficulty: 'Easy',
    tags: ['Quick', 'Comfort', 'Vegetarian'],
    description:
      'Silky, garlicky pasta with a light creamy sauce—perfect for a fast, cozy dinner.',
    ingredients: [
      '200g pasta',
      '4 cloves garlic, sliced',
      '1 tbsp olive oil',
      '1 tbsp butter',
      '150ml milk (or cream)',
      '2 tbsp grated cheese',
      'Salt & black pepper',
      'Chili flakes (optional)',
    ],
    steps: [
      'Boil pasta in salted water until al dente. Reserve 1/2 cup pasta water.',
      'Warm olive oil + butter. Sauté garlic until fragrant (do not brown).',
      'Add milk/cream. Simmer 2 minutes; season with salt and pepper.',
      'Toss pasta with sauce, cheese, and a splash of pasta water to loosen.',
      'Finish with chili flakes and extra cheese.',
    ],
  },
  {
    id: 'r2',
    title: 'Mango Yogurt Parfait',
    author: 'Rahul',
    image:
      'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=1600&q=80&fm=jpg&ixid=MnwyMDkyMnwwfDF8c2VhcmNofDF8fHlkb2d1cnQlMjBwYXJmYWl0fGVufDB8fHx8MTcwMDAwMDAwMA&ixlib=rb-4.0.3',
    minutes: 10,
    servings: 1,
    difficulty: 'Easy',
    tags: ['Dessert', 'No-Cook', 'Healthy'],
    description:
      'Layers of mango, yogurt, and crunchy granola for a bright, fresh snack.',
    ingredients: [
      '1 ripe mango, diced',
      '200g thick yogurt',
      '2 tbsp granola',
      '1 tsp honey (optional)',
      'Pinch of cardamom (optional)',
    ],
    steps: [
      'Mix yogurt with honey/cardamom if using.',
      'Layer mango, yogurt, and granola in a glass.',
      'Top with extra mango and serve immediately.',
    ],
  },
  {
    id: 'r3',
    title: 'Spicy Chickpea Bowl',
    author: 'Sara',
    image:
      'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=1600&q=80&fm=jpg&ixid=MnwyMDkyMnwwfDF8c2VhcmNofDF8fGJvd2wlMjBmb29kfGVufDB8fHx8MTcwMDAwMDAwMA&ixlib=rb-4.0.3',
    minutes: 30,
    servings: 2,
    difficulty: 'Medium',
    tags: ['Protein', 'Meal Prep', 'Vegan'],
    description:
      'A balanced bowl with spiced chickpeas, fresh salad, and a simple lemon-tahini drizzle.',
    ingredients: [
      '1 can chickpeas, drained',
      '1 tbsp olive oil',
      '1 tsp paprika',
      '1/2 tsp cumin',
      'Salt & pepper',
      '2 cups cooked rice (or quinoa)',
      'Cucumber + tomato salad',
      '2 tbsp tahini + lemon + water',
    ],
    steps: [
      'Toss chickpeas with oil and spices. Pan-toast until golden.',
      'Prepare salad and cook rice/quinoa.',
      'Whisk tahini with lemon and water to a drizzle consistency.',
      'Assemble bowls: grains, chickpeas, salad, drizzle.',
    ],
  },
]
