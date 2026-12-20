const Movie = require('../models/movie.model')

const getMovieById = async (id)=>{
    const movie = await Movie.findById(id)

    if ( !movie ){
        return {
            error: 'No movie found by the corresponding id provided',
            code: 404
        }
    }
    return movie
}

module.exports = {
    getMovieById
}