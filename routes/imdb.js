const express = require('express')
const router = express.Router()
const moviesController = require('../controller/movieController')

router.get('/api/v1/movies', moviesController.getAllMovies)
router.get('/api/v1/movies/:id', moviesController.getMovieByID)
router.post('/api/v1/movies', moviesController.createMovie)
router.put('/api/v1/movies/:id', moviesController.updateMovie)
router.delete('/api/v1/movies/:id', moviesController.deleteMovie)

module.exports = router