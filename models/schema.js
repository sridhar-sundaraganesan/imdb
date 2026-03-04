const mongoose = require('mongoose')
const slugify = require('slugify')

const movieSchema = new mongoose.Schema({
  name: { type: String, required: [true, 'Please add a name'], unique: true, trim: true, maxLength: [50, 'Name cannot be more than 50 characters'] },
  synopsis: { type: String, maxLength: 500 },
  genre: { type: String, required: [true, 'Please specify genre'] },
  director: { type: String, required: [true, `Please add director's name`] },
  slug: { type: String },
  cast: { type: [String] },
  duration: { type: Number, required: [true, 'Please add the movie duration'] },
  rating: { type: Number, min: 0, max: 10 },
  releaseDate: { type: Date, required: [true, 'Please provide release date of the film'] },
  certificate: { type: String, enum: ['U', 'U/A', 'A'] },
  producers: { type: [String] },
  language: { type: String, default: 'English' }
})

movieSchema.pre('save', async function () {
  console.log('Sluug ran', this.director)
  this.slug = slugify(this.director, { lower: true, strict: true })
})


module.exports = mongoose.model('Movie', movieSchema)