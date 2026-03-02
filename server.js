const express = require('express')
const app = express()
const dotenv = require('dotenv')
const colors = require('colors')
const imdbRoutes = require('./routes/imdb')
const connectDB = require('./config/db')
const morgan = require('morgan')

dotenv.config({ path: './config/config.env' })
const PORT = process.env.PORT || 4010

if (process.env.NODE_ENV === 'development') {
  app.use(morgan())
}

app.use(express.json())
app.use(imdbRoutes)

connectDB()


app.listen(PORT, () => {
  console.log(`Server running on ${process.env.NODE_ENV} mode in PORT ${process.env.PORT}`.yellow.bold);
})