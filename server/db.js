import mongoose from 'mongoose'
import dns from 'dns'

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/ai-skincare'

export async function connectDb() {
  if (mongoose.connection.readyState >= 1) return

  try {
    if (typeof MONGODB_URI === 'string' && MONGODB_URI.startsWith('mongodb+srv://')) {
      const servers = (process.env.DNS_SERVERS || '8.8.8.8,8.8.4.4')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
      if (servers.length) {
        dns.setServers(servers)
        console.log('Using DNS servers for SRV resolution:', servers.join(','))
      }
    }
  } catch (err) {
    console.warn('Failed to set DNS servers:', err && err.message)
  }

  await mongoose.connect(MONGODB_URI)
}
