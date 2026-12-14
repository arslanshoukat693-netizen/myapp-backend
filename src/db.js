const { Pool } = require('pg')

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || 5432),
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME || 'tasksdb',
})

pool.on('error', (err) => console.error('Database error:', err.message))

// Table khud ban jati hai. Database late start ho to dobara koshish karta hai.
async function initDb(retries = 10) {
  for (let i = 1; ; i++) {
    try {
      await pool.query(`
        CREATE TABLE IF NOT EXISTS tasks (
          id SERIAL PRIMARY KEY,
          title VARCHAR(200) NOT NULL,
          done BOOLEAN NOT NULL DEFAULT FALSE
        )`)
      return
    } catch (err) {
      if (i >= retries) throw err
      console.log(`Database ka wait (${i}/${retries}): ${err.message}`)
      await new Promise((r) => setTimeout(r, 3000))
    }
  }
}

module.exports = { pool, initDb }
