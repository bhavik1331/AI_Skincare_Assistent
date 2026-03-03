import 'dotenv/config'
import { connectDb } from './db.js'

async function run() {
  try {
    await connectDb()
    console.log('DB connect succeeded')
    process.exit(0)
  } catch (err) {
    console.error('DB connect failed:', err && (err.message || err))
    if (err && err.code) console.error('Error code:', err.code)
    process.exit(2)
  }
}

run()
