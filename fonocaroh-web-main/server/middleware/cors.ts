export default defineEventHandler((event) => {
  const allowedOrigins = [
    'https://fonocaroh.com',
    'https://www.fonocaroh.com',
    'http://localhost:3000' // Para desarrollo
  ]

  const origin = event.node.req.headers.origin

  if (origin && allowedOrigins.includes(origin)) {
    setResponseHeaders(event, {
      'Access-Control-Allow-Origin': origin,
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      'Access-Control-Allow-Credentials': 'true'
    })
  }

  if (event.node.req.method === 'OPTIONS') {
    event.node.res.statusCode = 204
    event.node.res.end()
  }
})
