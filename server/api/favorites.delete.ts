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

  const [result]: any = await connection.execute(
    'DELETE FROM favorite_beers WHERE beer_id = ?',
    [body.beer_id]
  )

  await connection.end()

  if (result.affectedRows === 0) {
    throw createError({ statusCode: 404, message: 'Bière non trouvée dans les favoris' })
  }

  return {
    message: 'Bière retirée des favoris',
    beer_id: body.beer_id,
  }
})
