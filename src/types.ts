export type Difficulty = 'Easy' | 'Medium' | 'Hard'

export type Recipe = {
  id: string
  title: string
  author: string
  image?: string
  minutes: number
  servings: number
  difficulty: Difficulty
  tags: string[]
  description: string
  ingredients: string[]
  steps: string[]
}
