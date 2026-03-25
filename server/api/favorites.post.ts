import mysql from 'mysql2/promise'
import bluebird from 'bluebird'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)

  if (!body?.beer_id) {
    throw createError({ statusCode: 400, message: 'beer_id est requis' })
  }

  const connection = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'root',
    database: 'tp4_beers',
    Promise: bluebird,
  })

  await connection.execute(
    'INSERT INTO favorite_beers (beer_id) VALUES (?)',
    [body.beer_id]
  )

  await connection.end()

  return {
    message: 'Bière ajoutée aux favoris',
    beer_id: body.beer_id,
  }
})
