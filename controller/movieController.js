const Movies = require('../models/schema')


//@Desc Get all movies from Database
//method / GET/api/v1/movies
exports.getAllMovies = async (req, res, next) => {
  try {
    const movies = await Movies.find()
    res.status(200).json({ success: true, data: movies })
  } catch (err) {
    res.status(400).json({ success: false, data: 'No such data' })
  }
}

//@Desc Get a Movie by ID from Database
//method / GET/api/v1/movies:id
exports.getMovieByID = async (req, res, next) => {
  try {
    const movie = await Movies.findById(req.params.id)
    res.status(200).json({ data: movie })
  } catch (err) {
    res.status(400).json({ data: 'No data' })
  }
}

//@Desc Create a Movie
//method / POST/api/v1/movies
exports.createMovie = async (req, res, next) => {
  try {
    const movie = await Movies.create(req.body)
    res.status(201).json({ success: true, data: movie })
  } catch (err) {
    res.status(400).json({ success: false, error: err.message })
  }
}

//@Desc Update a Movie by ID from Database
//method / PUT /api/v1/movies:id
exports.updateMovie = async (req, res, next) => {
  try {
    const movie = await Movies.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })
    res.status(200).json({ success: true, data: movie })
  } catch (err) {
    res.status(400).json({ success: false, data: 'Data not updated' })
  }
}

//@Desc Delete a Movie by ID from Database
//method / DELETE /api/v1/movies:id
exports.deleteMovie = async (req, res, next) => {
  try {
    const movie = await Movies.findByIdAndDelete(req.params.id)
    res.status(200).json({ success: true, data: 'Data deleted' })
  } catch (err) {
    res.status(400).json({ success: false, data: [] })
  }
}