import express from 'express'
import cors from 'cors'
import crypto from 'node:crypto'
import { createRecipe, getRecipe, listRecipes, seedIfEmpty } from './db'
import { seedRecipes } from './seed'

const app = express()

app.use(cors())
app.use(express.json({ limit: '1mb' }))

seedIfEmpty(seedRecipes)

app.get('/api/health', (_req, res) => {
  res.json({ ok: true })
})

app.get('/api/recipes', (_req, res) => {
  const rows = listRecipes()
  const mapped = rows.map((r) => ({
    id: r.id,
    title: r.title,
    author: r.author,
    image: r.image,
    minutes: r.minutes,
    servings: r.servings,
    difficulty: r.difficulty,
    tags: r.tags.split(',').map((t) => t.trim()).filter(Boolean),
    description: r.description,
    ingredients: JSON.parse(r.ingredients) as string[],
    steps: JSON.parse(r.steps) as string[],
    createdAt: r.createdAt,
  }))
  res.json(mapped)
})

app.get('/api/recipes/:id', (req, res) => {
  const row = getRecipe(req.params.id)
  if (!row) return res.status(404).json({ message: 'Not found' })

  res.json({
    id: row.id,
    title: row.title,
    author: row.author,
    image: row.image,
    minutes: row.minutes,
    servings: row.servings,
    difficulty: row.difficulty,
    tags: row.tags.split(',').map((t) => t.trim()).filter(Boolean),
    description: row.description,
    ingredients: JSON.parse(row.ingredients) as string[],
    steps: JSON.parse(row.steps) as string[],
    createdAt: row.createdAt,
  })
})

app.post('/api/recipes', (req, res) => {
  const body = req.body as Partial<{
    title: string
    author: string
    image: string
    minutes: number
    servings: number
    difficulty: 'Easy' | 'Medium' | 'Hard'
    tags: string[]
    description: string
    ingredients: string[]
    steps: string[]
  }>

  const title = (body.title ?? '').trim()
  const author = (body.author ?? '').trim()
  const description = (body.description ?? '').trim()

  if (title.length < 3) return res.status(400).json({ message: 'Title too short' })
  if (author.length < 2) return res.status(400).json({ message: 'Author too short' })
  if (description.length < 10)
    return res.status(400).json({ message: 'Description too short' })

  const id = `r_${crypto.randomUUID()}`

  const row = createRecipe({
    id,
    title,
    author,
    image: body.image ? String(body.image) : null,
    minutes: Number.isFinite(body.minutes) ? Number(body.minutes) : 20,
    servings: Number.isFinite(body.servings) ? Number(body.servings) : 2,
    difficulty: body.difficulty ?? 'Easy',
    tags: Array.isArray(body.tags) ? body.tags.join(',') : '',
    description,
    ingredients: JSON.stringify(Array.isArray(body.ingredients) ? body.ingredients : []),
    steps: JSON.stringify(Array.isArray(body.steps) ? body.steps : []),
  })

  res.status(201).json({ id: row.id })
})

const port = Number(process.env.PORT ?? 4000)
app.listen(port, () => {
  console.log(`API listening on http://localhost:${port}`)
})
