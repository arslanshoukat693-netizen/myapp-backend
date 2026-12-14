require('dotenv').config({ quiet: true })
const express = require('express')
const cors = require('cors')
const routes = require('./routes')
const { initDb } = require('./db')

const app = express()
const origin = process.env.CORS_ORIGIN || '*'

app.use(cors({ origin: origin === '*' ? '*' : origin.split(',').map((o) => o.trim().replace(/\/$/, '')) }))
app.use(express.json())

app.get('/', (req, res) => res.send('Backend chal raha hai'))
app.use('/api', routes)

app.use((err, req, res, next) => {
  console.error(err.message)
  const status = err.status || 500
  res.status(status).json({ error: status === 500 ? 'Server error' : 'Galat request' })
})

const port = process.env.PORT || 3000
initDb()
  .then(() => app.listen(port, () => console.log(`Server port ${port} par chal raha hai`)))
  .catch((err) => {
    console.error('Database connect nahi hua:', err.message)
    process.exit(1)
  })
