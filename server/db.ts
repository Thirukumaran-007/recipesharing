import Database from 'better-sqlite3'

export type RecipeRow = {
  id: string
  title: string
  author: string
  image: string | null
  minutes: number
  servings: number
  difficulty: 'Easy' | 'Medium' | 'Hard'
  tags: string
  description: string
  ingredients: string
  steps: string
  createdAt: string
}

const db = new Database('recipes.db')

db.pragma('journal_mode = WAL')

db.exec(`
CREATE TABLE IF NOT EXISTS recipes (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  author TEXT NOT NULL,
  image TEXT,
  minutes INTEGER NOT NULL,
  servings INTEGER NOT NULL,
  difficulty TEXT NOT NULL,
  tags TEXT NOT NULL,
  description TEXT NOT NULL,
  ingredients TEXT NOT NULL,
  steps TEXT NOT NULL,
  createdAt TEXT NOT NULL
);
`)

export function listRecipes(): RecipeRow[] {
  return db
    .prepare(
      `SELECT id, title, author, image, minutes, servings, difficulty, tags, description, ingredients, steps, createdAt
       FROM recipes
       ORDER BY datetime(createdAt) DESC`,
    )
    .all() as RecipeRow[]
}

export function getRecipe(id: string): RecipeRow | null {
  const row = db
    .prepare(
      `SELECT id, title, author, image, minutes, servings, difficulty, tags, description, ingredients, steps, createdAt
       FROM recipes
       WHERE id = ?`,
    )
    .get(id)
  return (row as RecipeRow | undefined) ?? null
}

export function createRecipe(input: Omit<RecipeRow, 'createdAt'> & { createdAt?: string }): RecipeRow {
  const createdAt = input.createdAt ?? new Date().toISOString()
  db.prepare(
    `INSERT INTO recipes (id, title, author, image, minutes, servings, difficulty, tags, description, ingredients, steps, createdAt)
     VALUES (@id, @title, @author, @image, @minutes, @servings, @difficulty, @tags, @description, @ingredients, @steps, @createdAt)`,
  ).run({ ...input, createdAt })

  const row = getRecipe(input.id)
  if (!row) throw new Error('Failed to create recipe')
  return row
}

export function seedIfEmpty(seed: RecipeRow[]) {
  const count = db.prepare('SELECT COUNT(1) as c FROM recipes').get() as { c: number }
  if (count.c > 0) return

  const insert = db.prepare(
    `INSERT INTO recipes (id, title, author, image, minutes, servings, difficulty, tags, description, ingredients, steps, createdAt)
     VALUES (@id, @title, @author, @image, @minutes, @servings, @difficulty, @tags, @description, @ingredients, @steps, @createdAt)`,
  )

  const tx = db.transaction((rows: RecipeRow[]) => {
    for (const r of rows) insert.run(r)
  })

  tx(seed)
}
