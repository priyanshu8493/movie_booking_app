const Movie = require('../models/movie.model')

const createMovie = async (req,res) => {
    try{

        const newMovie = await Movie.create( req.body )

        return res.status(201).json({
            success: true,
            error: {},
            data: newMovie,
            message: 'New movie created successfully !'
        })

    }
    catch(error){
        console.log(error)

        return res.status(500).json({
            success: false,
            error: error,
            data: {},
            message: 'Unexpected error'
        })

    }
}


module.exports = {
    createMovie
}