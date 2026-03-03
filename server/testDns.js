import dns from 'dns'

dns.resolveSrv('_mongodb._tcp.cluster0.zkpuz0l.mongodb.net', (err, addresses) => {
  if (err) {
    console.error('resolveSrv error:', err)
    process.exit(2)
  }
  console.log('SRV addresses:', addresses)
  process.exit(0)
})
