const ErrorResponse = require('../utils/errorResponse')
const Movies = require('../models/schema')

//@Desc Get all movies from Database
//method / GET/api/v1/movies
exports.getAllMovies = async (req, res, next) => {
  try {
    const movies = await Movies.find()
    res.status(200).json({ success: true, data: movies })
  } catch (err) {
    next(err)
  }
}

//@Desc Get a Movie by ID from Database
//method / GET/api/v1/movies:id
exports.getMovieByID = async (req, res, next) => {
  try {
    const movie = await Movies.findById(req.params.id)

    if (!movie) {
      return next(new ErrorResponse(`Movie not found with id of ${req.params.id}`, 404))
    }

    res.status(200).json({ data: movie })
  } catch (err) {
    next(err)
  }
}

//@Desc Create a Movie
//method / POST/api/v1/movies
exports.createMovie = async (req, res, next) => {
  try {
    const movie = await Movies.create(req.body)
    res.status(201).json({ success: true, data: movie })
  } catch (err) {
    next(err)
  }
}

//@Desc Update a Movie by ID from Database
//method / PUT /api/v1/movies:id
exports.updateMovie = async (req, res, next) => {
  try {
    const movie = await Movies.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })

    if (!movie) {
      return next(new ErrorResponse(`Movie not found with id of ${req.params.id}`, 404))
    }

    res.status(200).json({ success: true, data: movie })
  } catch (err) {
    next(err)
  }
}

//@Desc Delete a Movie by ID from Database
//method / DELETE /api/v1/movies:id
exports.deleteMovie = async (req, res, next) => {
  try {
    const movie = await Movies.findByIdAndDelete(req.params.id)

    if (!movie) {
      return next(new ErrorResponse(`Movie not found with id of ${req.params.id}`, 404))
    }

    res.status(200).json({ success: true, data: 'Data deleted' })
  } catch (err) {
    next(err)
  }
}