const router = require('express').Router()
const { pool } = require('./db')

const validId = (id) => /^\d{1,9}$/.test(id)

router.get('/health', async (req, res) => {
  await pool.query('SELECT 1')
  res.json({ status: 'ok', database: 'connected', server: require('os').hostname() })
})

router.get('/tasks', async (req, res) => {
  const { rows } = await pool.query('SELECT id, title, done FROM tasks ORDER BY id DESC')
  res.json(rows)
})

router.post('/tasks', async (req, res) => {
  const title = typeof req.body?.title === 'string' ? req.body.title.trim() : ''
  if (!title || title.length > 200) {
    return res.status(400).json({ error: 'title 1 se 200 characters ka hona chahiye' })
  }
  const { rows } = await pool.query(
    'INSERT INTO tasks (title) VALUES ($1) RETURNING id, title, done',
    [title],
  )
  res.status(201).json(rows[0])
})

router.patch('/tasks/:id', async (req, res) => {
  const { id } = req.params
  const done = req.body?.done
  if (!validId(id) || typeof done !== 'boolean') {
    return res.status(400).json({ error: 'sahi id aur done (true/false) chahiye' })
  }
  const { rows } = await pool.query(
    'UPDATE tasks SET done = $1 WHERE id = $2 RETURNING id, title, done',
    [done, id],
  )
  if (!rows[0]) return res.status(404).json({ error: 'task nahi mila' })
  res.json(rows[0])
})

router.delete('/tasks/:id', async (req, res) => {
  if (!validId(req.params.id)) return res.status(400).json({ error: 'sahi id chahiye' })
  const { rowCount } = await pool.query('DELETE FROM tasks WHERE id = $1', [req.params.id])
  if (!rowCount) return res.status(404).json({ error: 'task nahi mila' })
  res.sendStatus(204)
})

module.exports = router
