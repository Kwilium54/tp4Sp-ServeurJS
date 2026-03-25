import mysql from 'mysql2/promise'
import bluebird from 'bluebird'

export default defineEventHandler(async (event) => {
  const connection = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'root',
    database: 'tp4_beers',
    Promise: bluebird,
  })

  const [rows] = await connection.execute('SELECT * FROM favorite_beers')

  await connection.end()

  return {
    favorites: rows
  }
})
